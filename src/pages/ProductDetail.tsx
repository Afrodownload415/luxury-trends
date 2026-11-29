import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { getWhatsAppLink } from '../utils/whatsapp';
import { usePaystackPayment } from 'react-paystack';
import { useAuth } from '../contexts/AuthContext';

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  image_url: string;
}

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (!error && data) {
        setProduct(data);
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  // ADD TO CART FUNCTION
  const handleAddToCart = () => {
    if (!product) return;
    
    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Add new product
    existingCart.push(product);
    
    // Save back to localStorage
    localStorage.setItem('cart', JSON.stringify(existingCart));
    
    alert(`${product.title} added to cart!`);
    navigate('/cart'); // Send them to the cart page
  };

  // Paystack Configuration
  const paystackConfig = {
    reference: (new Date()).getTime().toString(), 
    email: user?.email || "guest@luxurytrends.com", 
    amount: product ? product.price * 100 : 0, 
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    currency: 'GHS',
  };

  const initializePayment = usePaystackPayment(paystackConfig);

  const onSuccess = async (reference: any) => {
    const { error } = await supabase.from('orders').insert({
      customer_email: user?.email || "guest@luxurytrends.com",
      product_id: product?.id,
      product_title: product?.title,
      amount: product?.price,
      currency: product?.currency,
      paystack_reference: reference.reference,
      status: 'paid'
    });

    if (error) {
      alert("Payment went through, but we couldn't save the order.");
    } else {
      alert(`Payment successful! Reference: ${reference.reference}.`);
    }
  };

  const onClose = () => console.log('Payment closed');

  if (loading) return <div className="text-center py-20 font-serif text-2xl">Loading...</div>;
  if (!product) return <div className="text-center py-20 font-serif text-2xl">Product not found.</div>;

  const waLink = getWhatsAppLink(product.title, product.price, product.currency);

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <Link to="/cart" className="text-sm font-medium hover:text-[#C6A667]">Cart</Link>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white border border-gray-200 p-2 shadow-sm aspect-square">
          {product.image_url ? (
            <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-serif mb-4">{product.title}</h1>
          <p className="text-2xl text-[#C6A667] font-medium mb-6">
            {product.currency} {product.price.toFixed(2)}
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description}
          </p>
          
          <div className="space-y-4">
            {/* ADD TO CART BUTTON */}
            <button 
              onClick={handleAddToCart}
              className="block w-full text-center bg-[#C6A667] text-white px-8 py-4 text-lg font-medium tracking-wide hover:bg-[#B5955A] transition"
            >
              Add to Cart
            </button>

            {/* PAYSTACK BUTTON */}
            <button 
              onClick={() => initializePayment({ onSuccess, onClose })}
              className="block w-full text-center bg-black text-white px-8 py-4 text-lg font-medium tracking-wide hover:bg-gray-800 transition"
            >
              Pay Online Now
            </button>

            {/* WHATSAPP BUTTON */}
            <a 
              href={waLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-center border border-[#C6A667] text-[#C6A667] px-8 py-4 text-lg font-medium tracking-wide hover:bg-[#C6A667] hover:text-white transition"
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
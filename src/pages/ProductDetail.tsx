import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../supabase';
import { getWhatsAppLink } from '../utils/whatsapp';
import { usePaystackPayment } from 'react-paystack';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import toast from 'react-hot-toast';

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  image_url: string;
  sellers?: {
    id: string;
    business_name: string;
  } | null;
}

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth(); 
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      // Fetch product AND the associated seller's business name
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          sellers (
            id,
            business_name
          )
        `)
        .eq('id', id)
        .single();

      if (!error && data) {
        setProduct(data as Product);
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  const paystackConfig = {
    reference: (new Date()).getTime().toString(),
    email: user?.email || "guest@luxurytrends.com",
    amount: product ? product.price * 100 : 0,
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    currency: 'GHS',
  };

  const initializePayment = usePaystackPayment(paystackConfig);

  const onSuccess = async (reference: any) => {
    try {
      const { error } = await supabase.from('orders').insert({
        customer_email: user?.email || 'guest@luxurytrends.com',
        product_name: product?.title || 'Unknown Product',
        total_amount: product?.price || 0,
      });
      if (error) throw error;
      toast.success(`Payment successful! Ref: ${reference.reference}`);
    } catch (err: any) {
      toast.error(`Payment successful, but failed to save order: ${err.message}`);
    }
  };

  const onClose = () => console.log('Payment closed');

  if (loading) return <div className="text-center py-20 font-serif text-2xl">Loading...</div>;
  if (!product) return <div className="text-center py-20 font-serif text-2xl">Product not found.</div>;

  const waLink = getWhatsAppLink(product.title, product.price, product.currency);

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Luxury Trends" className="h-10 md:h-14 w-auto object-contain" />
        </Link>
        <Link to="/shop" className="text-sm font-medium hover:text-[#C6A667]">Back to Shop</Link>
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
          {/* SELLER DETAILS */}
          {product.sellers && (
            <div className="mb-4">
              <span className="text-gray-500 text-sm">Sold by </span>
              <Link 
                to={`/store/${product.sellers.id}`} 
                className="text-[#C6A667] font-medium hover:underline text-sm tracking-wide uppercase"
              >
                {product.sellers.business_name}
              </Link>
            </div>
          )}

          <h1 className="text-4xl font-serif mb-4">{product.title}</h1>
          <p className="text-2xl text-[#C6A667] font-medium mb-6">
            {product.currency} {product.price.toFixed(2)}
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
          
          <div className="space-y-3">
            <button 
              onClick={() => {
                addToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  currency: product.currency,
                  image_url: product.image_url
                });
                toast.success('Added to Cart!');
              }}
              className="block w-full text-center bg-[#C6A667] text-white px-8 py-4 text-lg font-medium tracking-wide hover:bg-[#B5955A] transition"
            >
              Add to Cart
            </button>

            <button 
              onClick={() => initializePayment({ onSuccess, onClose })}
              className="block w-full text-center bg-black text-white px-8 py-4 text-lg font-medium tracking-wide hover:bg-gray-800 transition"
            >
              Pay Now (Card / MoMo)
            </button>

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
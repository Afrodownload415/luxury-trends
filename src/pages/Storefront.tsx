import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../supabase';

interface Seller {
  id: string;
  business_name: string;
  city: string;
  country: string;
}

interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  image_url: string;
}

export default function Storefront() {
  const { id } = useParams();
  const [seller, setSeller] = useState<Seller | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStorefrontData() {
      // 1. Fetch Seller Details
      const { data: sellerData } = await supabase
        .from('sellers')
        .select('*')
        .eq('id', id)
        .single();
      
      if (sellerData) setSeller(sellerData);

      // 2. Fetch ONLY this seller's approved products
      const { data: productsData } = await supabase
        .from('products')
        .select('*')
        .eq('seller_id', id)
        .eq('status', 'approved'); // <-- This ensures pending items stay hidden
      
      if (productsData) setProducts(productsData);
      
      setLoading(false);
    }
    fetchStorefrontData();
  }, [id]);

  if (loading) return <div className="text-center py-20 font-serif text-2xl">Loading Store...</div>;
  if (!seller) return <div className="text-center py-20 font-serif text-2xl">Seller not found.</div>;

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Luxury Trends" className="h-10 md:h-14 w-auto object-contain" />
        </Link>
        <Link to="/sellers" className="text-sm font-medium hover:text-[#C6A667]">Back to Sellers</Link>
      </header>

      {/* Seller Banner */}
      <section className="bg-[#F5EFE6] py-16 text-center px-4 border-b border-gray-200">
        <div className="w-24 h-24 bg-white border-2 border-[#C6A667] rounded-full mx-auto flex items-center justify-center mb-4 shadow-sm">
          <span className="font-serif text-4xl text-[#C6A667] font-bold">
            {seller.business_name.charAt(0).toUpperCase()}
          </span>
        </div>
        <h1 className="text-4xl font-serif mb-2">{seller.business_name}</h1>
        <p className="text-gray-600 tracking-wider uppercase text-sm">{seller.city}, {seller.country}</p>
      </section>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-serif mb-8 border-b border-gray-200 pb-4">Products from {seller.business_name}</h2>
        
        {products.length === 0 ? (
          <p className="text-gray-500 text-center py-12">This seller hasn't added any approved products yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="bg-white border border-gray-200 group cursor-pointer hover:shadow-md transition-shadow block">
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No Image</div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg truncate">{product.title}</h3>
                  <p className="text-[#C6A667] font-medium mt-1">
                    {product.currency} {Number(product.price).toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase';

interface Seller {
  id: string;
  business_name: string;
  city: string;
  country: string;
  whatsapp_number: string;
}

export default function Sellers() {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSellers() {
      // Fetch only sellers who have an active subscription
      const { data, error } = await supabase
        .from('sellers')
        .select('*')
        .eq('subscription_status', 'active');

      if (!error && data) {
        setSellers(data);
      }
      setLoading(false);
    }
    fetchSellers();
  }, []);

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Luxury Trends" className="h-10 md:h-14 w-auto object-contain" />
        </Link>
        <Link to="/shop" className="text-sm font-medium hover:text-[#C6A667]">Back to Shop</Link>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-serif mb-4 text-center">Featured Sellers</h1>
        <p className="text-center text-gray-600 mb-12">Discover premium brands from Ghana and around the world.</p>
        
        {loading ? (
          <p className="text-center text-gray-500">Loading sellers...</p>
        ) : sellers.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 text-center shadow-sm">
            <p className="text-gray-500 font-serif text-xl mb-2">No sellers yet</p>
            <p className="text-sm text-gray-400">Check back soon as our marketplace grows!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sellers.map((seller) => (
              <div key={seller.id} className="bg-white border border-gray-200 shadow-sm p-8 text-center flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="w-20 h-20 bg-[#FAF7F0] border-2 border-[#C6A667] rounded-full mx-auto flex items-center justify-center mb-4">
                    <span className="font-serif text-3xl text-[#C6A667] font-bold">
                      {seller.business_name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl mb-1">{seller.business_name}</h2>
                  <p className="text-gray-500 text-sm mb-6">{seller.city}, {seller.country}</p>
                </div>
                <Link 
                  to={`/store/${seller.id}`} 
                  className="block w-full bg-[#C6A667] text-white py-3 font-medium tracking-wide hover:bg-[#B5955A] transition"
                >
                  Visit Storefront
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
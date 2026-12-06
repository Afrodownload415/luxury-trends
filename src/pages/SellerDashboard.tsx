import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../supabase';

export default function SellerDashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [seller, setSeller] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login');
      return;
    }

    async function fetchSellerData() {
      const { data: sellerData, error } = await supabase
        .from('sellers')
        .select('*')
        .eq('profile_id', user.id)
        .single();

      if (error || !sellerData) {
        // If they aren't a seller yet, send them to register
        navigate('/register');
        return;
      }

      // --- SUBSCRIPTION CHECK ---
      const isActive = sellerData.subscription_status === 'active';
      const notExpired = sellerData.subscription_expires_at 
        ? new Date(sellerData.subscription_expires_at) > new Date() 
        : false;

      // If they haven't paid or it expired, send them to the subscribe page
      if (!isActive || !notExpired) {
        navigate('/subscribe');
        return;
      }

      setSeller(sellerData);

      // Fetch their products
      const { data: productsData } = await supabase
        .from('products')
        .select('*')
        .eq('seller_id', sellerData.id)
        .order('created_at', { ascending: false });
      
      if (productsData) setProducts(productsData);
      setLoading(false);
    }

    fetchSellerData();
  }, [user, authLoading, navigate]);

  if (authLoading || loading) return <div className="text-center py-20 font-serif text-2xl">Loading dashboard...</div>;
  if (!seller) return null; // Will redirect

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <div className="text-sm text-gray-600">{user?.email}</div>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-serif mb-2">Seller Dashboard</h1>
            <p className="text-gray-600">Manage your products and orders.</p>
          </div>
          <Link to="/seller/upload" className="bg-[#C6A667] text-white px-6 py-3 tracking-wide hover:bg-[#B5955A] transition">
            + Upload New Product
          </Link>
        </div>

        <div className="bg-white border border-gray-200 shadow-sm p-12 text-center">
          <p className="text-gray-500 font-serif text-xl mb-2">No products yet</p>
          <p className="text-sm text-gray-400">Click "Upload New Product" to add your first item.</p>
        </div>
      </main>
    </div>
  );
}
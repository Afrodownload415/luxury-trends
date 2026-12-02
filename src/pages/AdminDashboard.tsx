import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { useAuth } from '../contexts/AuthContext';

interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  image_url: string;
  status: string;
}

interface Order {
  id: string;
  created_at: string;
  customer_email: string;
  product_name: string;
  total_amount: number;
}

// YOUR EMAIL ADDRESS - Only you can access this page!
const ADMIN_EMAIL = "sackeye31@gmail.com"; 

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  const [pendingProducts, setPendingProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || user.email !== ADMIN_EMAIL)) {
      navigate('/');
      return;
    }
    fetchData();
  }, [user, authLoading, navigate]);

  async function fetchData() {
    // 1. Fetch Pending Products
    const { data: productData } = await supabase
      .from('products')
      .select('*')
      .eq('status', 'pending');
    
    if (productData) setPendingProducts(productData);

    // 2. Fetch Orders (if you have an orders table)
    const { data: orderData } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (orderData) setOrders(orderData);

    setLoading(false);
  }

  async function handleApprove(id: string) {
    await supabase.from('products').update({ status: 'approved' }).eq('id', id);
    fetchData();
  }

  async function handleReject(id: string) {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    await supabase.from('products').delete().eq('id', id);
    fetchData();
  }

  if (authLoading || loading) return <div className="text-center py-20 font-serif text-2xl">Loading...</div>;

  // Calculate Total Revenue
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total_amount || 0), 0);

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900 pb-20">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200 bg-black text-white">
        <h1 className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">ADMIN</span>
        </h1>
        <div className="flex items-center space-x-6">
          <span className="text-sm hidden md:block">{user?.email}</span>
          <Link to="/" className="text-sm font-medium hover:text-[#C6A667]">Back to Store</Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-12">
        
        {/* --- SECTION 1: PENDING APPROVALS --- */}
        <h2 className="text-3xl font-serif mb-6 border-b border-gray-300 pb-2">Pending Approvals</h2>
        
        {pendingProducts.length === 0 ? (
          <div className="bg-white border border-gray-200 p-8 text-center shadow-sm mb-12">
            <p className="text-gray-500 font-serif text-lg">No pending products to review.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 mb-12">
            {pendingProducts.map((product) => (
              <div key={product.id} className="bg-white border border-gray-200 p-4 shadow-sm flex flex-col md:flex-row items-center gap-4">
                <div className="w-24 h-24 bg-gray-100 flex-shrink-0">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>
                  )}
                </div>
                <div className="flex-grow text-center md:text-left">
                  <h3 className="font-serif text-xl">{product.title}</h3>
                  <p className="text-[#C6A667] font-medium">{product.currency} {product.price.toFixed(2)}</p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => handleApprove(product.id)} className="bg-green-600 text-white px-4 py-2 text-sm rounded hover:bg-green-700 transition">Approve</button>
                  <button onClick={() => handleReject(product.id)} className="bg-red-600 text-white px-4 py-2 text-sm rounded hover:bg-red-700 transition">Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --- SECTION 2: ORDERS & REVENUE --- */}
        <h2 className="text-3xl font-serif mb-6 border-b border-gray-300 pb-2">Orders & Revenue</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border border-gray-200 p-6 shadow-sm">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Total Orders</p>
            <p className="text-4xl font-serif">{orders.length}</p>
          </div>
          <div className="bg-white border border-gray-200 p-6 shadow-sm">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Total Revenue</p>
            <p className="text-4xl font-serif text-[#C6A667]">GHS {totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Product</th>
                <th className="p-4 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500">No orders yet.</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-600">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="p-4 text-sm">{order.customer_email}</td>
                    <td className="p-4 text-sm font-medium">{order.product_name}</td>
                    <td className="p-4 text-sm text-right font-medium text-[#C6A667]">GHS {order.total_amount.toFixed(2)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}
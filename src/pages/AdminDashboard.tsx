import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { useAuth } from '../contexts/AuthContext';

interface Order {
  id: string;
  customer_email: string;
  product_title: string;
  amount: number;
  currency: string;
  paystack_reference: string;
  status: string;
  created_at: string;
}

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // SECURITY CHECK: Redirect if not logged in or not the admin email
  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'sackeye31@gmail.com')) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    // Only fetch orders if the user is the admin
    if (!user || user.email !== 'sackeye31@gmail.com') return;

    async function fetchOrders() {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setOrders(data);
      }
      setLoading(false);
    }
    fetchOrders();
  }, [user]);

  // Calculate total revenue
  const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Admin Panel</span>
          <button 
            onClick={() => { supabase.auth.signOut(); navigate('/'); }}
            className="text-sm border border-black px-4 py-2 hover:bg-black hover:text-white transition"
          >
            Log Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-serif mb-8">Orders & Revenue</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-1">Total Orders</p>
            <p className="text-3xl font-serif">{orders.length}</p>
          </div>
          <div className="bg-white p-6 border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-1">Total Revenue</p>
            <p className="text-3xl font-serif text-[#C6A667]">GHS {totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm uppercase tracking-wider text-gray-500">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Product</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-500">Loading orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-500">No orders yet.</td></tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-sm">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="p-4 text-sm font-medium">{order.customer_email}</td>
                    <td className="p-4 text-sm">{order.product_title}</td>
                    <td className="p-4 text-sm font-bold text-[#C6A667]">{order.currency} {order.amount.toFixed(2)}</td>
                    <td className="p-4 text-sm font-mono text-gray-400">{order.paystack_reference}</td>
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
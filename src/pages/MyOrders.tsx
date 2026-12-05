import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { useAuth } from '../contexts/AuthContext';

export default function MyOrders() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return; 

    if (!user) {
      navigate('/login');
      return;
    }

    // Safely capture the email so TypeScript stops complaining
    const userEmail = user.email;
    if (!userEmail) return;

    async function fetchMyOrders() {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('customer_email', userEmail) // Use the safe variable here
        .order('created_at', { ascending: false });

      if (!error && data) {
        setOrders(data);
      }
      setLoading(false); 
    }

    fetchMyOrders();
  }, [user, authLoading, navigate]);

  if (authLoading || loading) return <div className="text-center py-20 font-serif text-2xl">Loading your orders...</div>;

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900 pb-20">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200 bg-black text-white">
        <h1 className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </h1>
        <Link to="/" className="text-sm font-medium hover:text-[#C6A667]">Back to Store</Link>
      </header>

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <h2 className="text-4xl font-serif mb-8">My Orders</h2>
        
        {orders.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 text-center shadow-sm">
            <p className="text-gray-500 font-serif text-xl mb-4">You haven't placed any orders yet.</p>
            <Link to="/shop" className="bg-[#C6A667] text-white px-6 py-3 tracking-wide hover:bg-[#B5955A] transition inline-block">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Product</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order.id || index} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-600">
                      {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="p-4 text-sm font-medium">{order.product_name || 'Product'}</td>
                    <td className="p-4 text-sm font-medium text-[#C6A667]">
                      GHS {Number(order.total_amount || 0).toFixed(2)}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : 
                        order.status === 'Processing' ? 'bg-purple-100 text-purple-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status || 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
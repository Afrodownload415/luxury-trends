import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { useAuth } from '../contexts/AuthContext';

const ADMIN_EMAIL = "sackeye31@gmail.com"; 

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  const [pendingProducts, setPendingProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || user.email !== ADMIN_EMAIL)) {
      navigate('/');
      return;
    }
    fetchData();
  }, [user, authLoading, navigate]);

  async function fetchData() {
    try {
      // 1. Fetch Pending Products
      const { data: prodData } = await supabase
        .from('products')
        .select('*')
        .eq('status', 'pending');
      if (prodData) setPendingProducts(prodData);

      // 2. Fetch Orders safely
      const { data: orderData } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (orderData) setOrders(orderData);

    } catch (error) {
      console.log("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleApprove(id: string) {
    const { error } = await supabase.from('products').update({ status: 'approved' }).eq('id', id);
    if (error) {
      alert("Error approving: " + error.message);
      console.error(error);
    } else {
      fetchData(); 
    }
  }

  async function handleReject(id: string) {
    if (!window.confirm("Delete this product forever?")) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      alert("Error deleting: " + error.message);
      console.error(error);
    } else {
      fetchData(); 
    }
  }

  async function handleUpdateOrderStatus(orderId: string, newStatus: string) {
    const { error } = await supabase.from('orders').update({ status: newStatus }).eq('id', orderId);
    if (error) {
      alert("Database Error: " + error.message);
      console.error(error);
    } else {
      fetchData(); 
    }
  }

  if (authLoading || loading) return <div className="p-20 text-center text-2xl font-serif">Loading Admin Data...</div>;

  const totalRevenue = orders.reduce((sum, order) => sum + Number(order.total_amount || 0), 0);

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
                  <p className="text-[#C6A667] font-medium">{product.currency} {Number(product.price).toFixed(2)}</p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => handleApprove(product.id)} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition">Approve</button>
                  <button onClick={() => handleReject(product.id)} className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition">Reject</button>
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
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Product</th>
                <th className="p-4 font-medium">Ship To</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">No online orders yet.</td>
                </tr>
              ) : (
                orders.map((order, index) => (
                  <tr key={order.id || index} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-600">
                      {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="p-4 text-sm">{order.customer_email || 'Guest'}</td>
                    <td className="p-4 text-sm font-medium">{order.product_name || 'Product'}</td>
                    
                    {/* NEW: Shipping Address Column */}
                    <td className="p-4 text-sm">
                      <p>{order.shipping_address || 'No address provided'}</p>
                      <p className="text-gray-500 text-xs">{order.phone_number || ''}</p>
                    </td>
                    
                    <td className="p-4 text-sm font-medium text-[#C6A667]">
                      GHS {Number(order.total_amount || 0).toFixed(2)}
                    </td>
                    <td className="p-4 text-center">
                      <select 
                        value={order.status || 'Pending'}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                        className={`px-2 py-1 rounded text-xs font-bold border ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800 border-green-300' : 
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800 border-blue-300' : 
                          'bg-yellow-100 text-yellow-800 border-yellow-300'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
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
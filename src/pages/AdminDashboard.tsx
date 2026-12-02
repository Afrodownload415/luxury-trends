import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase';

export default function AdminDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simplest possible fetch
    supabase.from('products').select('*').then(({ data, error }) => {
      if (!error && data) {
        setProducts(data);
      }
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="p-20 text-center text-2xl font-serif">Loading Admin Data...</div>;

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded shadow">
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold text-red-600">ADMIN PANEL (TEST)</h1>
          <Link to="/" className="text-blue-600 hover:underline">Back to Home</Link>
        </div>
        
        <h2 className="text-xl mb-4 font-bold">All Products in Database ({products.length})</h2>
        
        <div className="space-y-4">
          {products.map((p) => (
            <div key={p.id} className="border p-4 rounded flex justify-between items-center bg-gray-50">
              <div>
                <p className="font-bold text-lg">{p.title}</p>
                <p className="text-sm text-gray-600">Status: {p.status}</p>
                <p className="text-sm text-gray-600">Price: {p.currency} {p.price}</p>
              </div>
              {p.status === 'pending' && (
                <button 
                  onClick={async () => {
                    await supabase.from('products').update({ status: 'approved' }).eq('id', p.id);
                    window.location.reload();
                  }}
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  Approve
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
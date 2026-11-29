import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../supabase';

interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  status: string;
}

export default function SellerDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      if (!user) return; // Don't fetch if not logged in

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('seller_id', user.id) // <-- ONLY FETCH THIS SELLER'S PRODUCTS
        .order('created_at', { ascending: false });

      if (!error && data) {
        setProducts(data);
      }
      setLoading(false);
    }
    fetchProducts();
  }, [user]);

  async function handleDelete(id: string, title: string) {
    const confirmDelete = window.confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`);
    if (!confirmDelete) return;

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      alert("Error deleting product: " + error.message);
    } else {
      setProducts(products.filter(p => p.id !== id));
      alert("Product deleted successfully.");
    }
  }

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/" className="hover:text-[#C6A667]">Storefront</Link>
          <span className="text-[#C6A667]">Seller Dashboard</span>
        </nav>
        <div className="text-sm text-gray-600">{user?.email}</div>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-4xl font-serif mb-2">Seller Dashboard</h1>
            <p className="text-gray-600">Manage your products and orders.</p>
          </div>
          <Link to="/seller/upload" className="bg-[#C6A667] text-white px-6 py-3 tracking-wide hover:bg-[#B5955A] transition">
            + Upload New Product
          </Link>
        </div>

        <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
          {loading ? (
            <p className="p-8 text-center text-gray-500">Loading products...</p>
          ) : products.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500 font-serif text-xl mb-2">No products yet</p>
              <p className="text-sm text-gray-400">Click "Upload New Product" to add your first item.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-sm uppercase tracking-wider text-gray-500">
                  <th className="p-4 font-medium">Product</th>
                  <th className="p-4 font-medium">Price</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium">{product.title}</td>
                    <td className="p-4 text-[#C6A667] font-medium">{product.currency} {product.price.toFixed(2)}</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-2 py-1 text-xs font-bold uppercase rounded">
                        {product.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleDelete(product.id, product.title)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
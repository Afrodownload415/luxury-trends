import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase';

interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  image_url: string;
}

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('status', 'approved'); 

      if (error) {
        console.error('Error fetching products:', error);
      } else {
        setProducts(data || []);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      {/* HEADER WITH CART LINK */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/shop" className="text-[#C6A667]">Shop</Link>
          <Link to="/cart" className="hover:text-[#C6A667] font-bold text-black border-b border-black">Cart</Link>
          <Link to="/sellers" className="hover:text-[#C6A667]">Sellers</Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-serif mb-4 text-center">The Shop</h1>
        <p className="text-center text-gray-600 mb-12">Discover premium fashion, beauty and lifestyle products.</p>
        
        {loading ? (
          <p className="text-center text-gray-500">Loading products...</p>
        ) : products.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 text-center shadow-sm">
            <p className="text-gray-500 font-serif text-xl mb-2">Coming Soon</p>
            <p className="text-sm text-gray-400">Sellers will be able to upload products here soon.</p>
          </div>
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
                    {product.currency} {product.price.toFixed(2)}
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
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingCart, Search } from 'lucide-react';
import { supabase } from '../supabase';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  image_url: string;
  category_id: string;
}

interface Category {
  id: string;
  name: string;
}

export default function Shop() {
  const { user } = useAuth();
  const { cart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    async function fetchData() {
      // Fetch Products
      const { data: productData } = await supabase
        .from('products')
        .select('*')
        .eq('status', 'approved'); 
      if (productData) setProducts(productData);

      // Fetch Categories
      const { data: catData } = await supabase
        .from('categories')
        .select('*');
      if (catData) setCategories(catData);

      setLoading(false);
    }
    fetchData();
  }, []);

  // Logic to filter products based on search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category_id === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200 relative">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/shop" className="text-[#C6A667]">Shop</Link>
          <Link to="/sellers" className="hover:text-[#C6A667]">Sellers</Link>
          <Link to="/about" className="hover:text-[#C6A667]">About</Link>
        </nav>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/cart" className="relative hover:text-[#C6A667] transition">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#C6A667] text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
          
          {user ? (
            <Link to="/seller" className="text-sm border border-black px-6 py-2 hover:bg-black hover:text-white transition">Dashboard</Link>
          ) : (
            <Link to="/login" className="text-sm border border-black px-6 py-2 hover:bg-black hover:text-white transition">Become a Seller</Link>
          )}
        </div>

        <button className="md:hidden text-gray-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#FAF7F0] border-b border-gray-200 flex flex-col p-4 space-y-4 shadow-md z-50 md:hidden">
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium">Shop</Link>
            <Link to="/sellers" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium">Sellers</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium">About</Link>
            <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium text-[#C6A667]">
              My Cart ({cart.length})
            </Link>
            <hr className="border-gray-200" />
            {user ? (
              <Link to="/seller" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium text-[#C6A667]">
                Seller Dashboard
              </Link>
            ) : (
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium text-[#C6A667]">
                Become a Seller / Login
              </Link>
            )}
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <h1 className="text-4xl font-serif mb-4 text-center">The Shop</h1>
        <p className="text-center text-gray-600 mb-8">Discover premium fashion, beauty and lifestyle products.</p>
        
        {/* SEARCH AND FILTER BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-white p-4 border border-gray-200 shadow-sm mb-8 gap-4">
          {/* Search Input */}
          <div className="relative w-full md:w-1/2">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 focus:outline-none focus:border-[#C6A667]"
            />
          </div>

          {/* Category Dropdown */}
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-1/3 px-4 py-2 border border-gray-300 focus:outline-none focus:border-[#C6A667] bg-white"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 text-center shadow-sm">
            <p className="text-gray-500 font-serif text-xl mb-2">No products found</p>
            <p className="text-sm text-gray-400">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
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
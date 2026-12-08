import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { supabase } from '../supabase';
import Footer from '../components/Footer'; // <-- IMPORT FOOTER

export default function Home() {
  const { user } = useAuth();
  const { cart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900 flex flex-col">
      {/* Navigation */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200 relative">
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Luxury Trends" className="h-10 md:h-14 w-auto object-contain" />
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/shop" className="hover:text-[#C6A667]">Shop</Link>
          <Link to="/sellers" className="hover:text-[#C6A667]">Sellers</Link>
          <Link to="/about" className="hover:text-[#C6A667]">About</Link>
        </nav>
        
        {/* Desktop Auth & Cart Button */}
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
            <div className="flex items-center space-x-4">
              <Link to="/seller" className="text-sm font-medium hover:text-[#C6A667]">Dashboard</Link>
              <Link to="/my-orders" className="text-sm font-medium hover:text-[#C6A667]">My Orders</Link>
              <span className="text-sm text-gray-600 hidden lg:block">{user.email}</span>
              <button onClick={handleLogout} className="text-sm border border-black px-6 py-2 hover:bg-black hover:text-white transition">
                Log Out
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-sm border border-black px-6 py-2 hover:bg-black hover:text-white transition">
              Become a Seller
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-900" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Dropdown Menu */}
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
              <div className="flex flex-col space-y-3">
                <Link to="/seller" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium text-[#C6A667]">
                  Seller Dashboard
                </Link>
                <Link to="/my-orders" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium">My Orders</Link>
                <span className="text-sm text-gray-600">{user.email}</span>
                <button onClick={handleLogout} className="text-left text-sm text-red-600 font-medium">Log Out</button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium text-[#C6A667]">
                Become a Seller / Login
              </Link>
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="flex-grow flex flex-col items-center justify-center text-center px-4 py-32 bg-[#F5EFE6]">
        <p className="text-[#C6A667] tracking-[0.3em] uppercase text-sm mb-4">
          Ghana & Worldwide
        </p>
        <h2 className="text-5xl md:text-7xl font-serif max-w-3xl leading-tight">
          Luxury That Speaks <br />
          <span className="text-[#C6A667] italic">Your Language</span>
        </h2>
        <p className="mt-6 text-gray-600 max-w-lg">
          Discover premium fashion, beauty and lifestyle products from vetted sellers.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto px-4">
          <Link to="/shop" className="bg-[#C6A667] text-white px-8 py-3 tracking-wide hover:bg-[#B5955A] transition w-full sm:w-auto text-center">
            Shop Now
          </Link>
          <Link to="/login" className="border border-black px-8 py-3 tracking-wide hover:bg-black hover:text-white transition w-full sm:w-auto text-center">
            Become a Seller
          </Link>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />
    </div>
  );
}
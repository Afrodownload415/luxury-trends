import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../supabase';

export default function Home() {
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      {/* Navigation */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200 relative">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/shop" className="hover:text-[#C6A667]">Shop</Link>
          <Link to="/sellers" className="hover:text-[#C6A667]">Sellers</Link>
          <Link to="/about" className="hover:text-[#C6A667]">About</Link>
        </nav>
        
        {/* Desktop Auth Button */}
        <div className="hidden md:block">
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user.email}</span>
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
            <hr className="border-gray-200" />
            {user ? (
              <div className="flex flex-col space-y-3">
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
      <section className="flex flex-col items-center justify-center text-center px-4 py-32 bg-[#F5EFE6]">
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
    </div>
  );
}
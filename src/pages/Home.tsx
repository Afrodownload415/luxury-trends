import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../supabase';

export default function Home() {
  const { user } = useAuth();

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      {/* Navigation */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <h1 className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </h1>
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/shop" className="hover:text-[#C6A667]">Shop</Link>
          <Link to="/sellers" className="hover:text-[#C6A667]">Sellers</Link>
          <Link to="/about" className="hover:text-[#C6A667]">About</Link>
        </nav>
        
        {/* Auth Button */}
        {user ? (
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600 hidden md:block">{user.email}</span>
            <button onClick={handleLogout} className="text-sm border border-black px-6 py-2 hover:bg-black hover:text-white transition">
              Log Out
            </button>
          </div>
        ) : (
          <Link to="/login" className="text-sm border border-black px-6 py-2 hover:bg-black hover:text-white transition">
            Become a Seller
          </Link>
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
        <div className="mt-10 flex space-x-4">
          <Link to="/shop" className="bg-[#C6A667] text-white px-8 py-3 tracking-wide hover:bg-[#B5955A] transition">
            Shop Now
          </Link>
          <Link to="/login" className="border border-black px-8 py-3 tracking-wide hover:bg-black hover:text-white transition">
            Become a Seller
          </Link>
        </div>
      </section>
    </div>
  );
}
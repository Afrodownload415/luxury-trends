import { Link } from 'react-router-dom';

export default function Sellers() {
  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/shop" className="hover:text-[#C6A667]">Shop</Link>
          <Link to="/sellers" className="text-[#C6A667]">Sellers</Link>
          <Link to="/about" className="hover:text-[#C6A667]">About</Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12 text-center">
        <h1 className="text-4xl font-serif mb-4">Featured Sellers</h1>
        <p className="text-gray-600 mb-12">Discover the boutiques and brands that make Luxury Trends exclusive.</p>
        
        <div className="bg-white border border-gray-200 p-12 shadow-sm max-w-2xl mx-auto">
          <p className="text-gray-500 font-serif text-xl mb-4">Become a Seller</p>
          <p className="text-sm text-gray-500 mb-6">Join our curated list of vendors and sell to customers in Ghana and worldwide.</p>
          <Link to="/register" className="bg-[#C6A667] text-white px-8 py-3 tracking-wide hover:bg-[#B5955A] transition inline-block">
            Apply Now
          </Link>
        </div>
      </main>
    </div>
  );
}
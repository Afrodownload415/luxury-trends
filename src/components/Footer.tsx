import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-[#FAF7F0] pt-16 pb-8 border-t-4 border-[#C6A667]">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand & Slogan */}
        <div className="md:col-span-1">
          <Link to="/" className="inline-block mb-4">
             {/* Using the text logo here since the image has a white background */}
             <h2 className="font-serif text-3xl tracking-widest font-bold">
               LUXURY <span className="text-[#C6A667]">TRENDS</span>
             </h2>
          </Link>
          <p className="text-gray-400 text-sm mb-6 max-w-xs">
            Live Stylish, Feel Exclusive. Discover premium fashion, beauty, and lifestyle products from vetted sellers in Ghana and worldwide.
          </p>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="font-serif text-lg mb-4 text-[#C6A667]">Shop</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/shop" className="hover:text-white transition">All Products</Link></li>
            <li><Link to="/sellers" className="hover:text-white transition">Featured Sellers</Link></li>
            <li><Link to="/become-a-seller" className="hover:text-white transition">Become a Seller</Link></li>
            <li><Link to="/my-orders" className="hover:text-white transition">Track My Order</Link></li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="font-serif text-lg mb-4 text-[#C6A667]">Company</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
            <li><Link to="/" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link to="/" className="hover:text-white transition">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact & Support */}
        <div>
          <h3 className="font-serif text-lg mb-4 text-[#C6A667]">Support</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li>
              <a 
                href="https://wa.me/233542702541" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition"
              >
                <MessageCircle size={18} className="text-[#C6A667]" />
                WhatsApp Support
              </a>
            </li>
            <li>Accra, Ghana</li>
            <li>Available Worldwide</li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 tracking-wider">
        &copy; {new Date().getFullYear()} Luxury Trends Marketplace. All rights reserved.
      </div>
    </footer>
  );
}
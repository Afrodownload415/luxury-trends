import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-[#FAF7F0] mt-20">
      <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="text-2xl font-serif tracking-widest font-bold mb-4">
            LUXURY <span className="text-[#C6A667]">TRENDS</span>
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Live Stylish, Feel Exclusive. Discover premium fashion, beauty, and lifestyle products from vetted sellers in Ghana and worldwide.
          </p>
        </div>
        
        <div>
          <h4 className="font-serif text-xl mb-6 text-[#C6A667]">Shop</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/shop" className="hover:text-[#C6A667]">All Products</Link></li>
            <li><Link to="/sellers" className="hover:text-[#C6A667]">Featured Sellers</Link></li>
            <li><Link to="/become-a-seller" className="hover:text-[#C6A667]">Become a Seller</Link></li>
            <li><Link to="/my-orders" className="hover:text-[#C6A667]">Track My Order</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-serif text-xl mb-6 text-[#C6A667]">Company</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/about" className="hover:text-[#C6A667]">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-[#C6A667]">Contact Us</Link></li>
            <li><Link to="/privacy" className="hover:text-[#C6A667]">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-[#C6A667]">Terms & Conditions</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-serif text-xl mb-6 text-[#C6A667]">Support</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li>
              <a href="https://wa.me/233542702541" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#C6A667]">
                <MessageCircle size={18} />
                WhatsApp Support
              </a>
            </li>
            <li>Accra, Ghana</li>
            <li>Available Worldwide</li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Luxury Trends Marketplace. All rights reserved.
      </div>
    </footer>
  );
}
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/shop" className="hover:text-[#C6A667]">Shop</Link>
          <Link to="/sellers" className="hover:text-[#C6A667]">Sellers</Link>
          <Link to="/about" className="text-[#C6A667]">About</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-16">
        <h1 className="text-5xl font-serif mb-8 text-center">Our Story</h1>
        
        <div className="bg-white border border-gray-200 p-8 md:p-12 shadow-sm leading-relaxed text-gray-700 space-y-6">
          <p className="text-xl font-serif text-gray-900 italic mb-8 text-center">
            "Live Stylish, Feel Exclusive."
          </p>
          
          <p>
            Luxury Trends is a premium multi-vendor marketplace designed to connect discerning shoppers in Ghana and worldwide with independent sellers of high-end fashion, beauty, and lifestyle products.
          </p>
          
          <p>
            We believe that luxury should be accessible, curated, and trustworthy. Every seller on our platform is vetted and approved by our team to ensure that when you shop with us, you are receiving nothing but the best.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-100 text-center">
            <div>
              <h3 className="font-serif text-xl mb-2">Curated Quality</h3>
              <p className="text-sm text-gray-500">Every product is reviewed before it hits the shop.</p>
            </div>
            <div>
              <h3 className="font-serif text-xl mb-2">Global Reach</h3>
              <p className="text-sm text-gray-500">We connect local Ghanaian vendors with international buyers.</p>
            </div>
            <div>
              <h3 className="font-serif text-xl mb-2">Secure Shopping</h3>
              <p className="text-sm text-gray-500">Pay safely online via Card or Mobile Money, or order via WhatsApp.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
import { Link } from 'react-router-dom';

export default function Sellers() {
  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <Link to="/shop" className="text-sm font-medium hover:text-[#C6A667]">Back to Shop</Link>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-serif mb-6">Become a Seller</h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
          Join the Luxury Trends marketplace and reach thousands of customers in Ghana and worldwide. 
          Manage your own storefront, upload products, and grow your brand.
        </p>
        <div className="bg-white border border-gray-200 p-10 shadow-sm max-w-2xl mx-auto text-left space-y-4 mb-10">
          <h2 className="font-serif text-2xl mb-4 text-center">Why sell with us?</h2>
          <p>✓ <strong>Premium Marketplace:</strong> Your products surrounded by luxury brands.</p>
          <p>✓ <strong>WhatsApp Ordering:</strong> Customers can contact you instantly.</p>
          <p>✓ <strong>Secure Payments:</strong> Accept Card and Mobile Money online.</p>
        </div>
        <Link to="/login" className="bg-[#C6A667] text-white px-8 py-4 text-lg font-medium tracking-wide hover:bg-[#B5955A] transition inline-block">
          Start Selling Today
        </Link>
      </main>
    </div>
  );
}
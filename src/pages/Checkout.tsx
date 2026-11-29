import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // This is where we will connect Paystack later!
    alert('Order details saved! Next step: Connect to Paystack for payment.');
    
    // For now, we just clear the cart and send them to the home page
    // clearCart();
    // navigate('/');
    setLoading(false);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-serif mb-6">Your cart is empty</h1>
        <Link to="/shop" className="bg-[#C6A667] text-white px-6 py-3 hover:bg-[#B5955A] transition">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <Link to="/cart" className="text-sm font-medium hover:text-[#C6A667]">Back to Cart</Link>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Delivery Details Form */}
        <div>
          <h1 className="text-3xl font-serif mb-6">Delivery Details</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" name="fullName" required onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" name="email" required onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input type="tel" name="phone" required onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
              <input type="text" name="address" required onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input type="text" name="city" required onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-[#C6A667] text-white py-3 tracking-wide hover:bg-[#B5955A] transition disabled:opacity-50 mt-4">
              {loading ? 'Processing...' : `Pay Now (GHS ${cartTotal.toFixed(2)})`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white border border-gray-200 p-6 shadow-sm h-fit">
          <h2 className="text-xl font-serif mb-4 border-b pb-2">Order Summary</h2>
          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.quantity}x {item.title}</span>
                <span>GHS {(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-[#C6A667]">GHS {cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </main>
    </div>
  );
}
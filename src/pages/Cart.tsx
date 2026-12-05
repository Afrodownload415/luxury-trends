import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { usePaystackPayment } from 'react-paystack';
import { supabase } from '../supabase';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  const paystackConfig = {
    reference: (new Date()).getTime().toString(),
    email: user?.email || "guest@luxurytrends.com", 
    amount: cartTotal * 100,
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    currency: 'GHS',
  };

  const initializePayment = usePaystackPayment(paystackConfig);

  const onSuccess = async (reference: any) => {
    try {
      // 1. Save to database
      const orderItems = cart.map(item => ({
        customer_email: user?.email || 'guest@luxurytrends.com',
        product_name: item.title,
        total_amount: item.price * item.quantity,
        shipping_address: address,
        phone_number: phone,
      }));

      const { error } = await supabase.from('orders').insert(orderItems);
      if (error) throw error;

      // 2. Trigger the email notification using Vercel API
      const emailResponse = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerEmail: user?.email || 'guest@luxurytrends.com',
          productName: cart.map(item => `${item.title} (x${item.quantity})`).join(', '),
          amount: cartTotal,
          address: address,
        }),
      });

      if (!emailResponse.ok) {
        console.error("Email API failed:", await emailResponse.text());
      }
      
      toast.success(`Payment successful! Ref: ${reference.reference}`);
      clearCart(); 
      navigate('/my-orders'); 
    } catch (err: any) {
      toast.error(`Payment successful, but failed to save order: ${err.message}`);
    }
  };

  const handleCheckout = () => {
    if (!address || !phone) {
      toast.error("Please enter your delivery address and phone number.");
      return;
    }
    initializePayment({ onSuccess, onClose: () => {} });
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-serif mb-4">Your Cart is Empty</h1>
        <Link to="/shop" className="bg-[#C6A667] text-white px-8 py-3 hover:bg-[#B5955A]">Go Shopping</Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <Link to="/shop" className="text-sm font-medium hover:text-[#C6A667]">Continue Shopping</Link>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div>
          <h1 className="text-3xl font-serif mb-6">Shopping Cart</h1>
          <div className="bg-white border border-gray-200 shadow-sm p-6 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                <div className="w-20 h-20 bg-gray-100 flex-shrink-0">
                  <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-serif text-lg">{item.title}</h3>
                  <p className="text-[#C6A667]">{item.currency} {item.price.toFixed(2)} (x{item.quantity})</p>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-serif mb-6">Checkout</h1>
          <div className="bg-white border border-gray-200 shadow-sm p-6 space-y-4">
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
              <textarea 
                value={address} 
                onChange={(e) => setAddress(e.target.value)} 
                placeholder="Street name, City, Region"
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667] h-24" 
                required 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (for delivery)</label>
              <input 
                type="tel" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                placeholder="e.g. 0542702541"
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" 
                required 
              />
            </div>

            <div className="border-t border-gray-200 pt-4 mt-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-medium text-gray-600">Total:</span>
                <span className="text-2xl font-serif text-[#C6A667]">GHS {cartTotal.toFixed(2)}</span>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-black text-white py-4 text-lg font-medium tracking-wide hover:bg-gray-800 transition"
              >
                Pay Now (GHS {cartTotal.toFixed(2)})
              </button>
            </div>
            
          </div>
        </div>

      </main>
    </div>
  );
}
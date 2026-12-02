import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { usePaystackPayment } from 'react-paystack';
import { supabase } from '../supabase';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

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
      for (const item of cart) {
        await supabase.from('orders').insert({
          customer_email: user?.email || 'guest@luxurytrends.com',
          product_name: item.title,
          total_amount: item.price * item.quantity,
          status: 'Pending'
        });
      }
      alert(`Payment successful! Reference: ${reference.reference}`);
      clearCart(); 
      navigate('/my-orders'); 
    } catch (err: any) {
      alert("Payment successful but failed to save order.");
    }
  };

  const onClose = () => console.log('Payment closed');

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-serif mb-4">Your cart is empty</h1>
        <Link to="/shop" className="text-[#C6A667] hover:underline">Return to Shop</Link>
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

      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-serif mb-8 text-center">Checkout</h1>
        
        <div className="bg-white border border-gray-200 shadow-sm p-8 text-center">
          <p className="text-gray-600 mb-2">Total Amount to Pay:</p>
          <p className="text-4xl font-serif text-[#C6A667] mb-8">GHS {cartTotal.toFixed(2)}</p>
          
          <button 
            onClick={() => initializePayment({ onSuccess, onClose })}
            className="w-full bg-[#C6A667] text-white py-4 text-lg font-medium tracking-wide hover:bg-[#B5955A] transition"
          >
            Pay Now
          </button>
        </div>
      </main>
    </div>
  );
}
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { usePaystackPayment } from 'react-paystack';
import { supabase } from '../supabase';

export default function Cart() {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart();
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
      // Save all items in cart to the orders table
      const orderItems = cart.map(item => ({
        customer_email: user?.email || 'guest@luxurytrends.com',
        product_name: item.title,
        total_amount: item.price * item.quantity,
      }));

      const { error } = await supabase.from('orders').insert(orderItems);
      if (error) throw error;
      
      alert(`Payment successful! Reference: ${reference.reference}`);
      clearCart(); // Empty the cart
      navigate('/my-orders'); // Send them to see their order
    } catch (err: any) {
      alert(`Payment successful, but failed to save order: ${err.message}`);
    }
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

      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-serif mb-8">Shopping Cart</h1>
        
        <div className="bg-white border border-gray-200 shadow-sm p-6 mb-8 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-4 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
              <div className="w-20 h-20 bg-gray-100 flex-shrink-0">
                <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="text-[#C6A667]">{item.currency} {item.price.toFixed(2)} (x{item.quantity})</p>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-serif">Total:</h2>
          <h2 className="text-3xl font-serif text-[#C6A667]">GHS {cartTotal.toFixed(2)}</h2>
        </div>

        <button 
          onClick={() => initializePayment({ onSuccess, onClose: () => {} })}
          className="w-full bg-black text-white py-4 text-lg font-medium tracking-wide hover:bg-gray-800 transition"
        >
          Checkout & Pay (GHS {cartTotal.toFixed(2)})
        </button>
      </main>
    </div>
  );
}
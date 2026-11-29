import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function Checkout() {
  const { cart, cartTotal } = useCart();

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <Link to="/shop" className="text-sm font-medium hover:text-[#C6A667]">Back to Shop</Link>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-serif mb-8 text-center">Checkout</h1>
        
        {cart.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 text-center shadow-sm">
            <p className="text-gray-500 font-serif text-xl mb-4">Your cart is empty.</p>
            <Link to="/shop" className="bg-[#C6A667] text-white px-6 py-3 tracking-wide hover:bg-[#B5955A] transition">
              Go to Shop
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 shadow-sm p-8">
            <h2 className="font-serif text-2xl mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-[#C6A667]">{item.currency} {(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center font-serif text-2xl mb-8">
              <span>Total:</span>
              <span className="text-[#C6A667]">GHS {cartTotal.toFixed(2)}</span>
            </div>
            <button className="w-full bg-black text-white py-4 text-lg font-medium tracking-wide hover:bg-gray-800 transition">
              Pay Now
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
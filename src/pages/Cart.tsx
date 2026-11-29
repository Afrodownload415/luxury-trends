import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface CartItem {
  id: string;
  title: string;
  price: number;
  currency: string;
  image_url: string;
}

export default function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load cart from localStorage when page opens
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  }, []);

  // Remove item from cart
  const removeItem = (indexToRemove: number) => {
    const newCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <Link to="/shop" className="text-sm font-medium hover:text-[#C6A667]">Back to Shop</Link>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-serif mb-8 text-center">Shopping Cart</h1>
        
        {cart.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 shadow-sm text-center">
            <p className="text-gray-500 font-serif text-xl mb-2">Your cart is empty</p>
            <p className="text-sm text-gray-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
            <Link to="/shop" className="bg-[#C6A667] text-white px-8 py-3 tracking-wide hover:bg-[#B5955A] transition inline-block">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 shadow-sm">
            {cart.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 flex-shrink-0">
                    {item.image_url && <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg">{item.title}</h3>
                    <p className="text-[#C6A667] font-medium">{item.currency} {item.price.toFixed(2)}</p>
                  </div>
                </div>
                <button 
                  onClick={() => removeItem(index)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            ))}
            
            <div className="p-6 bg-gray-50 flex justify-between items-center border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Total</p>
                <p className="text-2xl font-serif text-[#C6A667]">GHS {total.toFixed(2)}</p>
              </div>
              <button className="bg-black text-white px-8 py-3 tracking-wide hover:bg-gray-800 transition">
                Checkout
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
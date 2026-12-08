import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import UpdatePassword from './pages/UpdatePassword';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Sellers from './pages/Sellers';
import Storefront from './pages/Storefront';
import About from './pages/About';
import SellerDashboard from './pages/SellerDashboard';
import UploadProduct from './pages/UploadProduct';
import Subscribe from './pages/Subscribe';
import BecomeSeller from './pages/BecomeSeller';
import AdminDashboard from './pages/AdminDashboard';
import MyOrders from './pages/MyOrders';
import Cart from './pages/Cart';

// Import the new pages
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

function App() {
  return (
    <>
      <Toaster 
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#0F0F0F',
            color: '#FAF7F0',
            border: '1px solid #C6A667',
            fontFamily: 'Inter, sans-serif',
            fontWeight: '500'
          },
        }}
      />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/sellers" element={<Sellers />} />
        <Route path="/store/:id" element={<Storefront />} />
        <Route path="/about" element={<About />} />

        {/* Legal & Contact Routes */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />

        {/* Customer Routes */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/my-orders" element={<MyOrders />} />

        {/* Seller Routes */}
        <Route path="/become-a-seller" element={<BecomeSeller />} />
        <Route path="/seller" element={<SellerDashboard />} />
        <Route path="/seller/upload" element={<UploadProduct />} />
        <Route path="/subscribe" element={<Subscribe />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;
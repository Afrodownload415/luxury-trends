import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Shop from './pages/Shop';
import SellerDashboard from './pages/SellerDashboard';
import UploadProduct from './pages/UploadProduct';
import ProductDetail from './pages/ProductDetail';
import ForgotPassword from './pages/ForgotPassword';
import UpdatePassword from './pages/UpdatePassword';
import Sellers from './pages/Sellers';
import About from './pages/About';
import AdminDashboard from './pages/AdminDashboard';
import MyOrders from './pages/MyOrders';
import Cart from './pages/Cart';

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
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/sellers" element={<Sellers />} />
        <Route path="/about" element={<About />} />
        <Route path="/seller" element={<SellerDashboard />} />
        <Route path="/seller/upload" element={<UploadProduct />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Shop from './pages/Shop';
import Sellers from './pages/Sellers';
import Cart from './pages/Cart';
import About from './pages/About';
import SellerDashboard from './pages/SellerDashboard';
import UploadProduct from './pages/UploadProduct';
import ProductDetail from './pages/ProductDetail';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/sellers" element={<Sellers />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/about" element={<About />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/seller" element={<SellerDashboard />} />
      <Route path="/seller/upload" element={<UploadProduct />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
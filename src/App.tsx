import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Shop from './pages/Shop';
import SellerDashboard from './pages/SellerDashboard';
import UploadProduct from './pages/UploadProduct';
import ProductDetail from './pages/ProductDetail';
import ForgotPassword from './pages/ForgotPassword';
import UpdatePassword from './pages/UpdatePassword';
import Sellers from './pages/Sellers'; // <-- NEW
import About from './pages/About';     // <-- NEW

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/update-password" element={<UpdatePassword />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/sellers" element={<Sellers />} />  {/* <-- NEW */}
      <Route path="/about" element={<About />} />      {/* <-- NEW */}
      <Route path="/seller" element={<SellerDashboard />} />
      <Route path="/seller/upload" element={<UploadProduct />} />
    </Routes>
  );
}

export default App;
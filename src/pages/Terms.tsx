import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900 pb-20">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Luxury Trends" className="h-10 md:h-14 w-auto object-contain" />
        </Link>
        <Link to="/" className="text-sm font-medium hover:text-[#C6A667]">Back to Home</Link>
      </header>
      <main className="max-w-3xl mx-auto px-8 py-20">
        <h1 className="text-4xl font-serif mb-8">Terms & Conditions</h1>
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>Welcome to Luxury Trends. By accessing our website and using our services, you agree to the following terms and conditions.</p>
          <h2 className="text-2xl font-serif mt-8 mb-4">1. Seller Subscriptions</h2>
          <p>Sellers are required to maintain an active monthly subscription to list products on the platform. Subscriptions renew automatically via the payment method provided until cancelled.</p>
          <h2 className="text-2xl font-serif mt-8 mb-4">2. Product Listings</h2>
          <p>All products uploaded by sellers are subject to admin approval. Luxury Trends reserves the right to reject or remove any product that violates our quality guidelines.</p>
          <h2 className="text-2xl font-serif mt-8 mb-4">3. Payments & Shipping</h2>
          <p>Transactions are handled securely through Paystack. Sellers are responsible for fulfilling orders and shipping products in a timely manner.</p>
          <p className="mt-8 text-sm text-gray-500">Last updated: December 2026</p>
        </div>
      </main>
    </div>
  );
}
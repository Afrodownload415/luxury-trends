import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900 pb-20">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Luxury Trends" className="h-10 md:h-14 w-auto object-contain" />
        </Link>
        <Link to="/" className="text-sm font-medium hover:text-[#C6A667]">Back to Home</Link>
      </header>
      <main className="max-w-3xl mx-auto px-8 py-20">
        <h1 className="text-4xl font-serif mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>At Luxury Trends, we take your privacy seriously. This policy outlines how we collect, use, and protect your personal information.</p>
          <h2 className="text-2xl font-serif mt-8 mb-4">1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as your name, email address, shipping address, and payment information when you make a purchase or create an account.</p>
          <h2 className="text-2xl font-serif mt-8 mb-4">2. How We Use Your Information</h2>
          <p>We use the information we collect to process transactions, communicate with you about your orders, and improve our marketplace.</p>
          <h2 className="text-2xl font-serif mt-8 mb-4">3. Payment Processing</h2>
          <p>All payments are processed securely through Paystack. We do not store your full credit card details on our servers.</p>
          <p className="mt-8 text-sm text-gray-500">Last updated: December 2026</p>
        </div>
      </main>
    </div>
  );
}
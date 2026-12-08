import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900 pb-20">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Luxury Trends" className="h-10 md:h-14 w-auto object-contain" />
        </Link>
        <Link to="/" className="text-sm font-medium hover:text-[#C6A667]">Back to Home</Link>
      </header>
      <main className="max-w-2xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-serif mb-6">Contact Us</h1>
        <p className="text-gray-600 mb-10 text-lg">Have a question about an order, a product, or becoming a seller? We are here to help.</p>
        <a 
          href="https://wa.me/233542702541" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block bg-[#C6A667] text-white px-8 py-4 text-lg font-medium tracking-wide hover:bg-[#B5955A] transition"
        >
          Chat with Support on WhatsApp
        </a>
        <p className="mt-6 text-sm text-gray-500">Available Monday - Saturday, 9am - 6pm GMT</p>
      </main>
    </div>
  );
}
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LUXURY <span className="text-[#C6A667]">TRENDS</span>
        </Link>
        <Link to="/shop" className="text-sm font-medium hover:text-[#C6A667]">Back to Shop</Link>
      </header>

      <main className="max-w-3xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-serif mb-8">Our Story</h1>
        <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
          <p>
            <strong>Luxury Trends</strong> was born from a simple vision: to create a premium, curated marketplace that connects discerning shoppers in Ghana and around the world with independent, high-quality sellers.
          </p>
          <p>
            We believe that luxury shouldn't be hard to find. Whether you are looking for a custom evening gown, a luxury watch, or premium beauty products, we bring the best vendors directly to your fingertips.
          </p>
          <p className="font-serif italic text-2xl text-[#C6A667] mt-12">
            "Live Stylish, Feel Exclusive."
          </p>
        </div>
      </main>
    </div>
  );
}
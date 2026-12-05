import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../supabase';
import toast from 'react-hot-toast';

export default function BecomeSeller() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [businessName, setBusinessName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Ghana');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    const { error } = await supabase.from('sellers').insert({
      profile_id: user.id,
      business_name: businessName,
      whatsapp_number: whatsapp,
      city: city,
      country: country,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Seller profile created!');
      navigate('/seller'); // This will now trigger the subscription check!
    }
  }

  if (!user) return <div className="text-center py-20 font-serif text-2xl">Please log in first.</div>;

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center px-4 py-12">
      <div className="bg-white p-8 border border-gray-200 shadow-sm w-full max-w-md">
        <h1 className="text-4xl font-serif mb-2 text-center">Become a Seller</h1>
        <p className="text-gray-600 text-sm text-center mb-6">
          Tell us a bit about your business to get started.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
            <input 
              type="text" 
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. Accra Luxe Boutique"
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
            <input 
              type="tel" 
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="e.g. 0542702541"
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input 
              type="text" 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Accra"
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
            <input 
              type="text" 
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#C6A667] text-white py-3 tracking-wide hover:bg-[#B5955A] transition disabled:opacity-50 mt-2"
          >
            {loading ? 'Creating Profile...' : 'Continue to Subscription'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <Link to="/" className="text-[#C6A667] hover:underline">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePaystackPayment } from 'react-paystack';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../supabase';
import toast from 'react-hot-toast';

export default function Subscribe() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [seller, setSeller] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSeller() {
      if (!user) return;
      const { data } = await supabase.from('sellers').select('*').eq('profile_id', user.id).single();
      setSeller(data);
      setLoading(false);
    }
    fetchSeller();
  }, [user]);

  const config = {
    reference: (new Date()).getTime().toString(),
    email: user?.email || '',
    amount: 1000, // GHS 10.00 (Amount in pesewas)
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    currency: 'GHS',
    plan: 'PLN_zyxh1nqbovhpo3t', // YOUR ACTUAL PLAN CODE
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = async (reference: any) => {
    toast.loading("Activating subscription...", { id: "sub" });
    
    try {
      // Call the backend API to verify payment and update the database
      const response = await fetch('/api/verify-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference: reference.reference, sellerId: seller.id }),
      });

      if (response.ok) {
        toast.success('Subscription activated successfully!', { id: "sub" });
        setTimeout(() => navigate('/seller'), 1500);
      } else {
        toast.error('Verification failed. Contact support.', { id: "sub" });
      }
    } catch (err) {
      toast.error('An error occurred during verification.', { id: "sub" });
    }
  };

  if (loading) return <div className="p-20 text-center font-serif text-2xl">Loading...</div>;
  if (!seller) return <div className="p-20 text-center font-serif text-2xl">Seller profile not found.</div>;

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center px-4">
      <div className="bg-white p-10 border border-gray-200 shadow-sm max-w-md w-full text-center">
        <h1 className="text-4xl font-serif mb-4">Activate Your Store</h1>
        <p className="text-gray-600 mb-8">
          Subscribe for <strong>GHS 10/month</strong> to start uploading products to Luxury Trends.
        </p>
        
        <button
          onClick={() => initializePayment({ onSuccess, onClose: () => {} })}
          className="w-full bg-[#C6A667] text-white py-4 text-lg font-medium hover:bg-[#B5955A] transition"
        >
          Pay GHS 10 & Subscribe
        </button>
        <p className="text-xs text-gray-400 mt-4">Automatic monthly renewal via Card.</p>
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

interface Category {
  id: string;
  name: string;
}

export default function UploadProduct() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchCategories() {
      const { data } = await supabase.from('categories').select('*');
      if (data) setCategories(data);
    }
    fetchCategories();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError('');
    setLoading(true);

    try {
      // 1. Fetch the seller profile ID for the logged-in user
      const { data: sellerData, error: sellerError } = await supabase
        .from('sellers')
        .select('id')
        .eq('profile_id', user.id)
        .single();

      // If no seller profile exists, stop the upload and tell the user.
      if (sellerError || !sellerData) {
        throw new Error("Seller profile not found. Please register as a seller first.");
      }

      let imageUrl = null;
      if (image) {
        const fileExt = image.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage.from('product-images').upload(fileName, image);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from('product-images').getPublicUrl(fileName);
        imageUrl = data.publicUrl;
      }

      // 2. Insert product WITH the correct seller_id
      const { error: dbError } = await supabase.from('products').insert({
        title: title, 
        description: description, 
        price: parseFloat(price), 
        currency: 'GHS', 
        status: 'pending', 
        image_url: imageUrl,
        category_id: categoryId || null,
        seller_id: sellerData.id // <-- THIS IS THE CRITICAL FIX
      });

      if (dbError) throw dbError;

      toast.success('Product uploaded! Pending admin approval.');
      navigate('/seller'); 
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Luxury Trends" className="h-10 w-auto object-contain" />
        </Link>
      </header>
      <main className="max-w-2xl mx-auto px-8 py-12">
        <Link to="/seller" className="text-sm text-gray-500 hover:text-[#C6A667] mb-6 inline-block">&larr; Back to Dashboard</Link>
        <h1 className="text-4xl font-serif mb-8">Upload New Product</h1>
        <form onSubmit={handleSubmit} className="bg-white p-8 border border-gray-200 shadow-sm space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" required />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667] bg-white" required>
              <option value="">Select a category...</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667] h-32" required />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (GHS)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" required />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
            <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667] bg-white" />
          </div>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <button type="submit" disabled={loading} className="w-full bg-[#C6A667] text-white py-3 tracking-wide hover:bg-[#B5955A] transition disabled:opacity-50">
            {loading ? 'Uploading...' : 'Publish Product'}
          </button>
        </form>
      </main>
    </div>
  );
}
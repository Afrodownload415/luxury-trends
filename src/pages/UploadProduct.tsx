import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

interface Category {
  id: string;
  name: string;
}

export default function UploadProduct() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState(''); // NEW
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<Category[]>([]); // NEW
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Fetch categories when page loads
  useEffect(() => {
    async function fetchCategories() {
      const { data } = await supabase.from('categories').select('*');
      if (data) setCategories(data);
    }
    fetchCategories();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let imageUrl = null;
      if (image) {
        const fileExt = image.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage.from('product-images').upload(fileName, image);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from('product-images').getPublicUrl(fileName);
        imageUrl = data.publicUrl;
      }

      const { error: dbError } = await supabase.from('products').insert({
        title: title, 
        description: description, 
        price: parseFloat(price), 
        currency: 'GHS', 
        status: 'pending', 
        image_url: imageUrl,
        category_id: categoryId || null // Save the selected category
      });

      if (dbError) throw dbError;

      alert('Product uploaded successfully! It is now pending admin approval.');
      navigate('/seller'); 
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#FAF7F0] min-h-screen font-sans text-gray-900">
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-200">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">LUXURY <span className="text-[#C6A667]">TRENDS</span></Link>
      </header>
      <main className="max-w-2xl mx-auto px-8 py-12">
        <Link to="/seller" className="text-sm text-gray-500 hover:text-[#C6A667] mb-6 inline-block">&larr; Back to Dashboard</Link>
        <h1 className="text-4xl font-serif mb-8">Upload New Product</h1>
        <form onSubmit={handleSubmit} className="bg-white p-8 border border-gray-200 shadow-sm space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667]" required />
          </div>
          
          {/* NEW: CATEGORY DROPDOWN */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select 
              value={categoryId} 
              onChange={(e) => setCategoryId(e.target.value)} 
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667] bg-white"
              required
            >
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
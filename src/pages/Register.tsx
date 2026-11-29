import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    // Create user in Supabase
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else if (data.user) {
      // Success!
      setMessage('Account created successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-serif mb-8 text-ink">Create Account</h1>
      
      <div className="bg-white p-8 border border-gray-200 shadow-sm w-full max-w-md">
        <p className="text-gray-600 mb-6 text-center text-sm">
          Join Luxury Trends today.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667] transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#C6A667] transition-colors"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {message && <p className="text-green-600 text-sm">{message}</p>}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#C6A667] text-white py-3 tracking-wide hover:bg-[#B5955A] transition-colors mt-2 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link to="/login" className="text-[#C6A667] hover:underline">Sign in</Link>
        </div>
      </div>

      <Link to="/" className="mt-8 text-gray-500 hover:text-[#C6A667] text-sm transition-colors">
        &larr; Back to Home
      </Link>
    </div>
  );
}
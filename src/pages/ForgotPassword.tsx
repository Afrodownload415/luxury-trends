import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    // Send reset email using Supabase
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      // This is the page the user will be redirected to after clicking the email link
      redirectTo: `${window.location.origin}/update-password`,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      setMessage('Password reset link sent! Please check your email inbox.');
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-serif mb-8 text-ink">Reset Password</h1>
      
      <div className="bg-white p-8 border border-gray-200 shadow-sm w-full max-w-md">
        <p className="text-gray-600 mb-6 text-center text-sm">
          Enter your email address and we will send you a link to reset your password.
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

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {message && <p className="text-green-600 text-sm">{message}</p>}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#C6A667] text-white py-3 tracking-wide hover:bg-[#B5955A] transition-colors mt-2 disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Remember your password? <Link to="/login" className="text-[#C6A667] hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    setLoading(false);

    if (result?.error) {
      setErrorMsg('Invalid email or password. Hint: admin@portal.com / Admin123');
    } else {
  
      router.push('/');
      router.refresh();
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 px-4 text-white">
      <div className="w-full max-w-md rounded-xl border border-gray-700 bg-gray-800 p-8 shadow-xl">
        <h1 className="mb-2 text-2xl font-bold text-gray-100">Portal Login</h1>
        <p className="mb-6 text-sm text-gray-400">Sign in to access your loan applications.</p>

        {errorMsg && (
          <div className="mb-4 rounded border border-red-500 bg-red-900/50 p-3 text-sm text-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Email Address</label>
            <input
              type="email"
              required
              className="w-full rounded border border-gray-600 bg-gray-700 p-2.5 text-white placeholder-gray-400 outline-none focus:border-blue-500"
              placeholder="user@portal.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Password</label>
            <input
              type="password"
              required
              className="w-full rounded border border-gray-600 bg-gray-700 p-2.5 text-white placeholder-gray-400 outline-none focus:border-blue-500"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-blue-600 p-2.5 font-medium text-white hover:bg-blue-500 transition-colors disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 border-t border-gray-700 pt-4 text-xs text-gray-500 space-y-1">
          <p><strong>Demo Roles:</strong></p>
          <p>User: precioussmith@example.com / User1234</p>
          <p>Admin: admin@portal.com / Admin123</p>
        </div>
      </div>
    </div>
  );
}

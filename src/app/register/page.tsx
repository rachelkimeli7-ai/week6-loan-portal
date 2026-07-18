'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setServerError('');
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (password.length < 8 || !/\d/.test(password)) {
      setErrors({ password: 'Password must be at least 8 characters and contain a number.' });
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setErrors({ confirmPassword: 'Passwords do not match.' });
      setLoading(false);
      return;
    }

    setTimeout(() => {
      setLoading(false);
      router.push('/login');
    }, 1000);
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded-lg shadow border border-gray-100">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Create an Account</h2>
      {serverError && <div className="p-3 bg-red-100 text-red-700 text-sm rounded mb-4">{serverError}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Full Name</label>
          <input required name="name" type="text" className="w-full border p-2 rounded mt-1 text-black" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email Address</label>
          <input required name="email" type="email" className="w-full border p-2 rounded mt-1 text-black" />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input required name="password" type="password" className="w-full border p-2 rounded mt-1 text-black" />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Confirm Password</label>
          <input required name="confirmPassword" type="password" className="w-full border p-2 rounded mt-1 text-black" />
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>
      <p className="text-xs text-center text-gray-500 mt-4">
        Already have an account? <Link href="/login" className="text-blue-600 hover:underline">Log In</Link>
      </p>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { login } from '@/features/auth/service';
import { setRole, setToken } from '@/lib/auth';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await login({
        email: email.trim().toLowerCase(),
        password,
      });

      setToken(response.access_token);
      setRole(response.user.role);
      window.location.href = '/flights';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <h2 className="text-3xl font-extrabold text-sky-600 mb-2 text-center">Login</h2>
      <p className="text-sm text-slate-500 text-center mb-6">Access your SkyWings account</p>

      {error && (
        <div className="bg-rose-50 text-rose-600 p-3 rounded-xl text-sm mb-4 text-center border border-rose-200">
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Email Address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@airticket.com"
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold p-3 rounded-xl shadow-lg shadow-sky-600/30 transition disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-sky-600 font-bold hover:underline">
          Sign Up
        </Link>
      </p>
    </div>
  );
}
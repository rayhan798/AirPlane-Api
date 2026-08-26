'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { getRole, getToken, removeToken } from '@/lib/auth';

interface HeaderProps {
  onOpenAuth: (type: 'login' | 'register') => void;
}

export default function Header({ onOpenAuth }: HeaderProps) {
  const authSnapshot = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener('storage', onStoreChange);
      return () => window.removeEventListener('storage', onStoreChange);
    },
    () => `${Boolean(getToken())}:${getRole() || ''}`,
    () => 'false:',
  );
  const [isLoggedIn, role = null] = authSnapshot.split(':');

  const handleLogout = async () => {
    try {
      await fetch('/api/airplane-auth/logout', { method: 'POST' });
    } finally {
      removeToken();
      window.location.href = '/login';
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black text-sky-600 tracking-wider cursor-pointer flex items-center gap-2">
          <span>✈️</span> SkyWings
        </Link>
        
        <nav className="hidden md:flex gap-6 font-medium text-slate-600 items-center">
          <Link href="/" className="hover:text-sky-600 transition">Home</Link>
          <Link href="/flights" className="hover:text-sky-600 transition">Flights</Link>
          <Link href="/#search" className="hover:text-sky-600 transition">Search</Link>
          <Link href="/#about" className="hover:text-sky-600 transition">About</Link>
        </nav>

        <div className="flex items-center gap-3">
          {isLoggedIn === 'true' ? (
            <>
              <span className="hidden text-xs font-bold uppercase tracking-wider text-slate-500 sm:inline">
                {role || 'Account'}
              </span>
              <button
                onClick={handleLogout}
                title="Logout"
                aria-label="Logout"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                <LogOut className="size-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onOpenAuth('login')}
                className="rounded-lg px-4 py-2 font-semibold text-sky-600 transition hover:bg-sky-50"
              >
                Login
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="rounded-lg bg-sky-600 px-4 py-2 font-semibold text-white shadow transition hover:bg-sky-700"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
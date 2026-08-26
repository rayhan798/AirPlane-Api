'use client';

import React, { useState } from 'react';
import type { ReactNode } from "react";
import Header from "@/components/layout/Navbar"; // Adjust import path if your header is located elsewhere
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/features/auth/context";
import LoginForm from "@/components/authentication/login-form";
import RegisterForm from "@/components/authentication/register-form";

export default function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authType, setAuthType] = useState<'login' | 'register'>('login');

  const handleOpenAuth = (type: 'login' | 'register') => {
    setAuthType(type);
    setAuthModalOpen(true);
  };

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-white">
        {/* Pass the handler to the Header/Navbar */}
        <Header onOpenAuth={handleOpenAuth} />

        <main className="flex-1 container mx-auto px-4 py-8 md:px-6">
          <div className="animate-in fade-in duration-500">
            {children}
          </div>
        </main>

        <Footer />

        {/* Auth Modal Popup */}
        {authModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center p-4 z-50">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl relative overflow-hidden">
              <button
                onClick={() => setAuthModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black font-bold text-lg z-10"
              >
                ✕
              </button>
              
              <div className="p-2">
                {authType === 'login' ? <LoginForm /> : <RegisterForm />}
              </div>
            </div>
          </div>
        )}
      </div>
    </AuthProvider>
  );
}
'use client';
import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <h3 className="text-white text-lg font-bold mb-4">✈️ SkyWings</h3>
          <p className="text-sm">Your reliable partner for fast and secure air ticket bookings across the country.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Flights</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition">Refund Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Newsletter</h4>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="p-2 bg-slate-800 border border-slate-700 rounded-lg text-sm w-full outline-none text-white focus:border-sky-500" 
            />
            <button className="bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-sky-700 transition">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 border-t border-slate-800 pt-6 text-center text-sm">
        &copy; 2026 SkyWings Airplane Ticketing System. All rights reserved.
      </div>
    </footer>
  );
}
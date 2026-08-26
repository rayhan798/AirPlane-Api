'use client';

import React, { useState } from 'react';

export default function Hero() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching flights from:', from, 'to:', to, 'on:', date);
    alert(`Searching flights from ${from || 'Anywhere'} to ${to || 'Anywhere'}!`);
  };

  return (
    <section className="relative bg-gradient-to-r from-sky-600 via-indigo-600 to-blue-700 text-white py-28 px-4 text-center overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        <span className="bg-sky-500/30 text-sky-100 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest border border-sky-400/30">
          ✈️ Next-Gen Air Ticketing System
        </span>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Explore the Skies with <span className="text-sky-300">Ultimate Comfort</span>
        </h1>
        
        <p className="text-lg md:text-xl text-sky-100 max-w-2xl mx-auto font-light">
          Book flights instantly, manage your trips seamlessly, and experience hassle-free air travel across destinations.
        </p>

        {/* Flight Search Widget */}
        <form onSubmit={handleSearch} className="bg-white p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-3 text-slate-800 mt-10">
          <div className="flex-1 text-left">
            <label className="block text-xs font-bold text-slate-500 mb-1 ml-1 uppercase">From</label>
            <input 
              type="text" 
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Origin (e.g. Dhaka)" 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none transition" 
            />
          </div>

          <div className="flex-1 text-left">
            <label className="block text-xs font-bold text-slate-500 mb-1 ml-1 uppercase">To</label>
            <input 
              type="text" 
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Destination (e.g. Cox's Bazar)" 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none transition" 
            />
          </div>

          <div className="flex-1 text-left">
            <label className="block text-xs font-bold text-slate-500 mb-1 ml-1 uppercase">Journey Date</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none transition" 
            />
          </div>

          <div className="flex items-end">
            <button 
              type="submit" 
              className="w-full md:w-auto bg-sky-600 hover:bg-sky-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-sky-600/30 transition transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Search Flight
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
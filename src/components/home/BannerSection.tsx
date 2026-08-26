"use client";

import React, { useState } from "react";

export default function CTASection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribed:", email);
  };

  return (
    <section className="w-full bg-[#f8f9fa] py-16 px-4 md:px-8 flex items-center justify-center font-sans">
      <div className="max-w-[1200px] w-full mx-auto relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#5f3df0] via-[#7546f7] to-[#b768fa] p-8 md:p-14 lg:p-16 text-white shadow-xl">
        
        {/* Subtle Light Rays Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.15),transparent_50%)] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Side: Content & Form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.22] mb-8 max-w-[500px]">
              Make the first step toward managing your tasks more effectively.
            </h2>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-[480px]">
              <input
                type="email"
                placeholder="Enter your email.."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full sm:w-auto flex-1 bg-[#fffdf9] text-slate-800 placeholder-gray-400 px-6 py-3.5 rounded-full text-[14px] outline-none shadow-inner border border-white/20 transition-all focus:ring-2 focus:ring-purple-300"
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#0d0f17] hover:bg-black text-white text-[14px] font-medium px-7 py-3.5 rounded-full shadow-md transition-all duration-200 shrink-0 active:scale-95"
              >
                Subscribe now
              </button>
            </form>
          </div>

          {/* Right Side: Exact Hand-Drawn SVG Illustration */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative min-h-[260px]">
            <div className="relative w-full max-w-[380px] h-[260px]">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                
                {/* --- Curved Arrow Lines --- */}
                {/* Blue Bottom Wavy Line */}
                <path d="M 10 230 C 40 220, 50 160, 80 170 C 110 180, 100 220, 130 200 C 170 170, 200 120, 290 80" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 285 80 L 290 80 L 288 87" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />

                {/* Cyan Arrow Line */}
                <path d="M 50 210 C 120 180, 140 100, 295 105" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
                <path d="M 290 100 L 295 105 L 290 110" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

                {/* Pink/Purple Arrow Line */}
                <path d="M 70 190 C 150 140, 180 80, 305 75" stroke="#e879f9" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

                {/* Orange Bottom Upward Arrow */}
                <path d="M 175 225 C 220 220, 260 180, 310 135" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 305 135 L 310 135 L 308 140" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />

                {/* Orange/Yellow Wave */}
                <path d="M 220 225 C 240 160, 270 180, 310 160" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" opacity="0.8" />


                {/* --- Character (Full Vector Art) --- */}
                <g transform="translate(130, 60)">
                  
                  {/* Left Extended Leg (Kicking High) */}
                  <path d="M 50 115 L -10 135" stroke="#f1e5d1" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 50 115 L -10 135" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  
                  {/* Sock & Shoe (Left) */}
                  <path d="M -10 135 L -25 125" stroke="#ffffff" strokeWidth="12" strokeLinecap="round" />
                  <path d="M -25 125 C -35 115, -35 135, -28 142 Z" fill="#0d0f17" stroke="#000000" strokeWidth="1.5" />

                  {/* Right Supporting Leg */}
                  <path d="M 85 140 L 85 195" stroke="#f1e5d1" strokeWidth="12" strokeLinecap="round" />
                  
                  {/* Sock & Shoe (Right) */}
                  <path d="M 85 190 L 85 205" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
                  <ellipse cx="80" cy="208" rx="10" ry="5" fill="#0d0f17" stroke="#000000" strokeWidth="1.5" />

                  {/* Wide Shorts */}
                  <path d="M 35 110 L 0 145 L 35 140 L 65 115 Z" fill="#cfc3b3" stroke="#000000" strokeWidth="1.5" />
                  <path d="M 60 115 L 60 155 L 90 152 L 95 110 Z" fill="#cfc3b3" stroke="#000000" strokeWidth="1.5" />

                  {/* Shirt Layer */}
                  <path d="M 40 100 Q 65 120 90 100 Z" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />

                  {/* Black Oversized Top */}
                  <path d="M 40 50 C 30 70, 35 95, 45 105 C 65 110, 85 110, 95 100 C 105 90, 105 65, 95 45 Z" fill="#0d0f17" stroke="#000000" strokeWidth="1.5" />

                  {/* Extended Arm (Right Side) */}
                  <path d="M 90 60 Q 120 70 135 60" stroke="#0d0f17" strokeWidth="16" strokeLinecap="round" />
                  {/* Open Hand */}
                  <path d="M 135 55 Q 145 50 140 68 Q 130 75 135 55" fill="#f1e5d1" stroke="#000000" strokeWidth="1.5" />

                  {/* Collar */}
                  <path d="M 60 40 L 65 52 L 75 40" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />

                  {/* Head */}
                  <ellipse cx="68" cy="28" rx="15" ry="17" fill="#f1e5d1" stroke="#000000" strokeWidth="1.5" />

                  {/* Hair */}
                  <path d="M 50 25 C 50 5, 85 5, 85 25 C 85 12, 72 10, 68 15 C 60 8, 52 15, 50 25 Z" fill="#0d0f17" />
                  <path d="M 68 10 C 70 0, 75 2, 72 10 Z" fill="#0d0f17" /> {/* Hair Bun/Pigtail */}

                  {/* Glasses */}
                  <circle cx="62" cy="27" r="6" stroke="#000000" strokeWidth="1.5" fill="none" />
                  <circle cx="74" cy="27" r="6" stroke="#000000" strokeWidth="1.5" fill="none" />
                  <line x1="68" y1="27" x2="68" y2="27" stroke="#000000" strokeWidth="1.5" />
                  
                  {/* Smile */}
                  <path d="M 64 36 Q 68 40 72 36" stroke="#000000" strokeWidth="1.5" fill="none" strokeLinecap="round" />

                </g>
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
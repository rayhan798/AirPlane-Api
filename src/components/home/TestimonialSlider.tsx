"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- মোmock ডেটা (ইমেজ অনুযায়ী) ---
const testimonials = [
  {
    id: 1,
    name: "Richard",
    role: "Community Organiser",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg", // Replace with real asset if available
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/be/Nestl%C3%A9_logo.svg", // Nestle Logo SVG
    quote:
      "“This platform completely changed how our support team operates. From intelligent workflows to real-time analytics everything is designed to scale. We now handle more than double the number of support tickets with the same team compromising service quality.”",
  },
  {
    id: 2,
    name: "Rudra Ghosh",
    role: "Community Organiser",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg", // Replace with real asset if available
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/be/Nestl%C3%A9_logo.svg", // Nestle Logo SVG
    quote:
      "“This platform completely changed how our support team operates. From intelligent workflows to real-time analytics everything is designed to scale. We now handle more than double the number of support tickets with the same team compromising service quality.”",
  },
  {
    id: 3,
    name: "Richard",
    role: "Community Organiser",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg", // Duplicated for slider effect
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/be/Nestl%C3%A9_logo.svg",
    quote:
      "“This platform completely changed how our support team operates. From intelligent workflows to real-time analytics everything is designed to scale. We now handle more than double the number of support tickets with the same team compromising service quality.”",
  },
  {
    id: 4,
    name: "Rudra Ghosh",
    role: "Community Organiser",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg", // Duplicated for slider effect
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/be/Nestl%C3%A9_logo.svg",
    quote:
      "“This platform completely changed how our support team operates. From intelligent workflows to real-time analytics everything is designed to scale. We now handle more than double the number of support tickets with the same team compromising service quality.”",
  },
  // Infinite looping এর জন্য array টিকে ৩ বার duplicate করা হয়েছে
];

const allTestimonials = [...testimonials, ...testimonials, ...testimonials];

// --- স্লাইডার সেটিংস ---
const AUTO_SLIDE_INTERVAL = 3000; // ৩ সেকেন্ড পর পর স্লাইড হবে
const SLIDE_WIDTH = 460; // কার্ডের প্রস্থ + গ্যাপ
const GAP = 24; // কার্ডগুলোর মাঝখানের গ্যাপ

export default function TestimonialSlider() {
  const [position, setPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalItems = testimonials.length;
  const maxPosition = totalItems * (SLIDE_WIDTH + GAP);
  const containerRef = useRef<HTMLDivElement>(null);

  // --- Auto Slide Logic ---
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setPosition((prev) => {
        const next = prev - (SLIDE_WIDTH + GAP);
        // Infinite Loop Logic
        if (Math.abs(next) >= maxPosition) {
          return 0; // Reset smoothly
        }
        return next;
      });
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, [isPaused, maxPosition]);

  return (
    <section className="w-full bg-[#fdfdfd] py-24 px-4 md:px-12 overflow-hidden select-none">
      <div className="max-w-[1500px] mx-auto">
        
        {/* --- Header Section (ইমেজ অনুযায়ী) --- */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <span className="text-sm font-semibold text-gray-500 mb-3 block">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight max-w-xl">
              Experiences shared by our customers
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 bg-gray-100 border border-gray-200/50 p-1.5 rounded-full shadow-inner"
          >
            <span className="text-xs md:text-sm text-gray-600 px-4">
              What's your work finance
            </span>
            <button className="bg-[#6355ff] hover:bg-[#5243f0] text-white text-xs md:text-sm font-semibold px-6 py-2.5 rounded-full shadow-md transition-all active:scale-95 whitespace-nowrap">
              See how default works
            </button>
          </motion.div>
        </div>

        {/* --- Testimonial Slider Container --- */}
        <div
          ref={containerRef}
          className="relative w-full cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)} // Hover করলে Pause
          onMouseLeave={() => setIsPaused(false)} // Mouse সরালে Resume
        >
          {/* Subtle Fades at Edges (Optional, for better visual wrap) */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#fdfdfd] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#fdfdfd] to-transparent z-10 pointer-events-none" />

          {/* Animated Slider Track */}
          <motion.div
            className="flex items-start"
            style={{ gap: `${GAP}px` }}
            animate={{ x: position }}
            transition={{
              ease: "linear", // Smooth continuous motion
              duration: isPaused ? 0.2 : 0.8, // Slow down when paused/resumed
            }}
          >
            {allTestimonials.map((testimonial, index) => (
              
              // --- Testimonial Card (ইমেজ অনুযায়ী হুবহু ডিজাইন) ---
              <motion.div
                key={`${testimonial.id}-${index}`}
                className="flex-shrink-0 bg-white p-8 rounded-3xl border border-gray-100/70 shadow-sm flex flex-col justify-between"
                style={{ width: `${SLIDE_WIDTH}px`, minHeight: '380px' }}
                whileHover={{
                  y: -10, // Hover Effect: উঠে যাবে
                  borderColor: '#e2e8f0',
                  boxShadow: "0 20px 25px -5px rgba(99, 85, 255, 0.05), 0 10px 10px -5px rgba(99, 85, 255, 0.02)",
                  transition: { duration: 0.3 }
                }}
              >
                {/* Header (Avatar, Info, Logo) */}
                <div className="flex items-center justify-between gap-4 mb-8">
                  <div className="flex items-center gap-4">
                    {/* 3D-style Avatar shadow matching bento grid feel */}
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-xl ring-1 ring-gray-100 flex-shrink-0">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 leading-tight">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-400 font-medium mt-0.5">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  
                  {/* Company Logo */}
                  <div className="h-7 shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                    <img
                      src={testimonial.logo}
                      alt="Nestle Logo"
                      className="h-full object-contain"
                    />
                  </div>
                </div>

                {/* Quote (ইমেজ অনুযায়ী Subtle Gradient Background) */}
                <div className="flex-1 bg-gradient-to-br from-gray-50/50 to-gray-50 p-6 rounded-2xl border border-gray-100/50">
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed font-medium">
                    {testimonial.quote}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
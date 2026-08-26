"use client";

import React from "react";
import { motion } from "framer-motion";

export default function LogoMarquee() {
  const logos = [
    { name: "awardco", text: "awardco" },
    { name: "coinbase", text: "coinbase" },
    { name: "secureframe", text: "secureframe" },
    { name: "vanta", text: "Vanta" },
    { name: "milliman", text: "Milliman" },
  ];

  // Infinite Marquee array (duplicated for smooth continuous loop)
  const duplicatedLogos = [...logos, ...logos, ...logos];

  return (
    <div className="w-full bg-[#6355ff] py-6 overflow-hidden relative select-none">
      {/* Subtle Side Fades for Seamless Look */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#6355ff] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#6355ff] to-transparent z-10 pointer-events-none" />

      {/* Dynamic Animated Slider Track */}
      <motion.div
        className="flex items-center gap-12 sm:gap-20 w-max"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 15, // Speed control (lower value = faster)
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={index}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-opacity font-bold text-xl sm:text-2xl tracking-tight opacity-90 cursor-pointer"
          >
            {/* Logo Text / Graphic */}
            <span className="capitalize font-semibold">{logo.text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
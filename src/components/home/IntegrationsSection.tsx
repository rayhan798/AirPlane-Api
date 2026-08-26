"use client";

import React from "react";
import { motion } from "framer-motion";

// --- Integration Data ---
const topRowTools = [
  {
    name: "Dropbox",
    desc: "Say goodbye to hidden bank charges.",
    bgColor: "bg-blue-600",
    icon: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 2l6 4-6 4-6-4 6-4zm12 0l6 4-6 4-6-4 6-4zM0 10l6 4 6-4-6-4-6 4zm24 0l-6-4-6 4 6 4 6-4zM6 18l6 4 6-4-6-4-6 4z" />
      </svg>
    ),
  },
  {
    name: "Shopify",
    desc: "Say goodbye to hidden bank charges.",
    bgColor: "bg-[#95bf47]",
    icon: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M15.34 2.86a.48.48 0 00-.47-.13c-.15.04-.26.15-.3.3l-.71 3.23a.47.47 0 00.34.56c.04.01.09.01.13.01.22 0 .42-.15.47-.37l.63-2.88c.36.08.7.2 1.02.37.14.07.31.05.43-.04.12-.09.18-.24.15-.39a.48.48 0 00-.39-.33 7.84 7.84 0 00-1.3-.33z" />
        <path d="M21.4 7.27c-.23-.27-.58-.42-.94-.41h-2.12l-1.63-4.88c-.28-.84-1.07-1.42-1.97-1.42h-5.48c-.9 0-1.69.58-1.97 1.42L5.66 6.86H3.54c-.36-.01-.71.14-.94.41-.23.28-.32.65-.25 1l2.45 13.56c.15.84.88 1.45 1.74 1.45h10.92c.86 0 1.59-.61 1.74-1.45l2.45-13.56c.07-.35-.02-.72-.25-1z" />
      </svg>
    ),
  },
  {
    name: "Hubspot",
    desc: "Say goodbye to hidden bank charges.",
    bgColor: "bg-[#ff7a59]",
    icon: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.8 9.4V6.7c.6-.4 1-1.1 1-1.9 0-1.2-1-2.2-2.2-2.2s-2.2 1-2.2 2.2c0 .8.4 1.5 1 1.9v2.7c-1.1.4-2 1.3-2.4 2.4l-3-1.8v-1.1c.5-.4.8-1 .8-1.7 0-1.2-1-2.2-2.2-2.2s-2.2 1-2.2 2.2c0 .7.3 1.3.8 1.7v1.1l-3 1.8c-.4-1.1-1.3-2-2.4-2.4V6.7c.6-.4 1-1.1 1-1.9 0-1.2-1-2.2-2.2-2.2S0 3.6 0 4.8c0 .8.4 1.5 1 1.9v2.7C.4 9.8 0 10.7 0 11.8c0 1.7 1.3 3 3 3 1.1 0 2-.6 2.5-1.5l3.1 1.9c0 .1 0 .2 0 .3 0 1.7 1.3 3 3 3s3-1.3 3-3c0-.1 0-.2 0-.3l3.1-1.9c.5.9 1.4 1.5 2.5 1.5 1.7 0 3-1.3 3-3 0-1.1-.4-2-1-2.4z" />
      </svg>
    ),
  },
  {
    name: "Slack",
    desc: "Say goodbye to hidden bank charges.",
    bgColor: "bg-white",
    icon: (
      <svg className="w-6 h-6 text-[#E01E5A]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 15a3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3h3v3zm1.5 0a3 3 0 0 1 3-3 3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3 3 3 0 0 1-3-3V15zm0-7.5a3 3 0 0 1-3-3 3 3 0 0 1 3-3h3v3a3 3 0 0 1-3 3z" />
      </svg>
    ),
  },
];

const bottomRowTools = [
  {
    name: "Intercom",
    desc: "Say goodbye to hidden bank charges.",
    bgColor: "bg-[#0057ff]",
    icon: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 2.237.734 4.305 1.974 5.977L2.5 21.5l3.523-1.474A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm-3 13H7v-6h2v6zm4 0h-2V7h2v8zm4 0h-2v-4h2v4z" />
      </svg>
    ),
  },
  {
    name: "Flowmap",
    desc: "Say goodbye to hidden bank charges.",
    bgColor: "bg-black",
    icon: (
      <span className="text-white font-extrabold text-sm tracking-tighter">
        F||l
      </span>
    ),
  },
  {
    name: "Zapier",
    desc: "Say goodbye to hidden bank charges.",
    bgColor: "bg-[#ff4f00]",
    icon: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.5 2L3 13.5h7.5L9 22l10.5-11.5h-7.5L13.5 2z" />
      </svg>
    ),
  },
  {
    name: "Notion",
    desc: "Say goodbye to hidden bank charges.",
    bgColor: "bg-white",
    icon: (
      <span className="text-black font-extrabold text-lg">
        N
      </span>
    ),
  },
];

// Continuous Looping helper
const doubleTopTools = [...topRowTools, ...topRowTools, ...topRowTools, ...topRowTools];
const doubleBottomTools = [...bottomRowTools, ...bottomRowTools, ...bottomRowTools, ...bottomRowTools];

export default function IntegrationsSection() {
  return (
    <section className="min-h-screen w-full bg-[#05010d] flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden font-sans">
      
      {/* Container Box with Gradient Glow (Matching Image) */}
      <div className="max-w-6xl w-full bg-[#0d071b] border border-white/10 rounded-[36px] py-16 relative overflow-hidden shadow-2xl">
        
        {/* Background Radial Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-purple-600/20 via-pink-600/10 to-transparent rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />

        {/* --- Header Section --- */}
        <div className="text-center max-w-2xl mx-auto px-6 mb-16 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Toxci works with the tools you use.
          </h2>
          <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-normal">
            Connect your workflows with integrations that actually work. Use our off-the-shelf
            integrations, or build a custom integration with our REST API.
          </p>
        </div>

        {/* --- Dual Slider Area --- */}
        <div className="space-y-6 relative z-10 overflow-hidden">
          
          {/* Edge Blur Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0d071b] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0d071b] to-transparent z-20 pointer-events-none" />

          {/* ROW 1: RIGHT TO LEFT (Slide Left) */}
          <div className="flex overflow-hidden group">
            <motion.div
              className="flex gap-5 shrink-0"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 25,
                repeat: Infinity,
              }}
            >
              {doubleTopTools.map((tool, index) => (
                <div
                  key={`top-${index}`}
                  className="w-[340px] md:w-[380px] bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md border border-white/10 rounded-full p-2.5 pr-6 flex items-center gap-4 transition-all duration-300 hover:scale-105 cursor-pointer shrink-0 shadow-lg"
                >
                  {/* Icon Circle */}
                  <div
                    className={`w-14 h-14 rounded-full ${tool.bgColor} flex items-center justify-center shrink-0 shadow-inner`}
                  >
                    {tool.icon}
                  </div>
                  
                  {/* Text Container */}
                  <div className="flex flex-col">
                    <h3 className="text-sm font-semibold text-white leading-tight">
                      {tool.name}
                    </h3>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-tight font-normal">
                      {tool.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ROW 2: LEFT TO RIGHT (Slide Right) */}
          <div className="flex overflow-hidden group">
            <motion.div
              className="flex gap-5 shrink-0"
              animate={{ x: ["-50%", "0%"] }}
              transition={{
                ease: "linear",
                duration: 25,
                repeat: Infinity,
              }}
            >
              {doubleBottomTools.map((tool, index) => (
                <div
                  key={`bottom-${index}`}
                  className="w-[340px] md:w-[380px] bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md border border-white/10 rounded-full p-2.5 pr-6 flex items-center gap-4 transition-all duration-300 hover:scale-105 cursor-pointer shrink-0 shadow-lg"
                >
                  {/* Icon Circle */}
                  <div
                    className={`w-14 h-14 rounded-full ${tool.bgColor} flex items-center justify-center shrink-0 shadow-inner`}
                  >
                    {tool.icon}
                  </div>
                  
                  {/* Text Container */}
                  <div className="flex flex-col">
                    <h3 className="text-sm font-semibold text-white leading-tight">
                      {tool.name}
                    </h3>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-tight font-normal">
                      {tool.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
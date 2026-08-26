"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ProductivityBentoGrid() {
  // Card 2: Live Timer & Progress State
  const [seconds, setSeconds] = useState(56);
  const [minutes, setMinutes] = useState(0);

  // Card 4: Dynamic Wave Chart State
  const [taskCount, setTaskCount] = useState(103);
  const [wavePath, setWavePath] = useState(
    "M 0 100 Q 30 20, 70 50 T 140 10 T 210 60 T 280 120 L 280 160 L 0 160 Z"
  );

  // Live Timer Simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev >= 59) {
          setMinutes((m) => m + 1);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Live Area Line Chart Fluctuations
  useEffect(() => {
    const chartInterval = setInterval(() => {
      setTaskCount((prev) => prev + Math.floor(Math.random() * 3) - 1);
      const randomOffset1 = Math.floor(Math.random() * 20) + 10;
      const randomOffset2 = Math.floor(Math.random() * 30) + 40;
      setWavePath(
        `M 0 100 Q 30 ${randomOffset1}, 70 ${randomOffset2} T 140 15 T 210 65 T 280 120 L 280 160 L 0 160 Z`
      );
    }, 2500);

    return () => clearInterval(chartInterval);
  }, []);

  return (
    <section className="min-h-screen w-full bg-[#070510] text-white py-20 px-4 md:px-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Gradient Blurs */}
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 left-1/4 w-72 h-72 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 block">
            Features built for real work
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Experience features that take your <br />
            productivity to the next level.
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Custom Workspace */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-6 bg-white text-slate-900 rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[260px]"
          >
            <div className="max-w-[210px] z-10">
              <h3 className="text-xl font-bold mb-2 text-slate-900">Custom workspace</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                A Workspace in Clivrio is main dedicated environment that brings together
              </p>
            </div>

            {/* Fixed Centered Interactive Rotating Radar Nodes */}
            <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-72 h-72 flex items-center justify-center">
              {/* Circles */}
              <div className="absolute w-56 h-56 rounded-full border border-gray-100" />
              <div className="absolute w-40 h-40 rounded-full border border-gray-100" />
              
              {/* Center Avatar - Fixed Perfectly in Middle */}
              <div className="absolute w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center shadow-lg z-20 overflow-hidden border-2 border-white">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Orbiting Badges */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                className="absolute w-56 h-56 z-10"
              >
                <span className="absolute top-[-10px] left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                  Method
                </span>
                <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                  Ideas
                </span>
                <span className="absolute left-[-10px] top-1/2 -translate-y-1/2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                  Sectors
                </span>
                <span className="absolute right-[-10px] top-1/2 -translate-y-1/2 bg-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                  Data
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Card 2: Progress Tracking (Timer Widget) */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-6 bg-white text-slate-900 rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[260px]"
          >
            <div className="max-w-[210px] z-10">
              <h3 className="text-xl font-bold mb-2 text-slate-900">Progress tracking</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                A Workspace in Clivrio is main dedicated environment that brings together
              </p>
            </div>

            {/* Overlapping Dynamic Floating Widgets */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 items-end">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="bg-white border border-gray-100 rounded-2xl p-3 shadow-xl w-48 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">⏱️ Time tracker</span>
                </div>
                <span className="text-xs font-bold text-slate-800">
                  05:{minutes < 10 ? `0${minutes}` : minutes}:{seconds < 10 ? `0${seconds}` : seconds}
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                className="bg-white border border-gray-100 rounded-2xl p-4 shadow-xl w-56 flex items-center justify-between relative"
              >
                <div>
                  <span className="bg-gray-100 text-slate-800 text-[10px] font-bold px-2 py-1 rounded-full block w-max mb-1">
                    6/10 Task Complete
                  </span>
                  <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full inline-block">
                    3/9 Project Complete
                  </span>
                </div>

                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="24" cy="24" r="18" stroke="#f1f5f9" strokeWidth="4" fill="transparent" />
                    <motion.circle
                      cx="24"
                      cy="24"
                      r="18"
                      stroke="#4f46e5"
                      strokeWidth="4"
                      strokeDasharray={113}
                      animate={{ strokeDashoffset: [113, 30] }}
                      transition={{ duration: 2, ease: "easeOut" }}
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Card 3: Collaborate with your team */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-4 bg-white text-slate-900 rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[360px]"
          >
            <div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">Collaborate with your team</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                Invite teammates or partners to share projects and work together and seamlessly organized.
              </p>
            </div>

            {/* Fixed Centered Orbit System Animation */}
            <div className="w-full h-48 flex items-center justify-center relative mt-4">
              {/* Circles */}
              <div className="absolute w-44 h-44 rounded-full border border-dashed border-gray-200" />
              <div className="absolute w-28 h-28 rounded-full border border-gray-100" />
              
              {/* Center Brand Icon - Fixed Perfectly in Middle */}
              <div className="absolute w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white shadow-lg z-20 text-xl">
                🐝
              </div>

              {/* Orbiting Orbs */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                className="absolute w-44 h-44 z-10"
              >
                <span className="w-3 h-3 bg-blue-500 rounded-full absolute top-1 right-6 shadow-sm" />
                <span className="w-3.5 h-3.5 bg-emerald-400 rounded-full absolute bottom-4 left-6 shadow-sm" />
                <span className="w-4 h-4 bg-indigo-600 rounded-full absolute bottom-2 right-10 shadow-sm" />
                <span className="w-2.5 h-2.5 bg-purple-400 rounded-full absolute top-8 left-1 shadow-sm" />
              </motion.div>
            </div>
          </motion.div>

          {/* Card 4: Track your success */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-4 bg-white text-slate-900 rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[360px]"
          >
            <div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">Track your success</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                Maintaining a good work-life balance and a positive attitude is important for mental well-being
              </p>
            </div>

            <div className="relative w-full h-44 flex flex-col justify-end">
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg z-10 flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                {taskCount} Task Complete
              </motion.div>

              <svg viewBox="0 0 280 160" className="w-full h-32 overflow-visible">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                <motion.path
                  d={wavePath}
                  fill="url(#chartGradient)"
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
                <motion.path
                  d="M 0 100 Q 30 20, 70 50 T 140 10 T 210 60 T 280 120"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="3"
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              </svg>

              <div className="flex justify-between items-center pt-3 border-t border-gray-100 text-center">
                <div>
                  <span className="text-base font-extrabold text-indigo-600 block">99%</span>
                  <span className="text-[10px] text-gray-400 font-medium">On time</span>
                </div>
                <div>
                  <span className="text-base font-extrabold text-indigo-600 block">18 hrs</span>
                  <span className="text-[10px] text-gray-400 font-medium">Time saved</span>
                </div>
                <div>
                  <span className="text-base font-extrabold text-indigo-600 block">100%</span>
                  <span className="text-[10px] text-gray-400 font-medium">Priority met</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 5: Your action needed (Fixed Perfect Alignment) */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-4 bg-white text-slate-900 rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[360px]"
          >
            <div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">Your action needed</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                We've reviewed your application, and there are a few things you'll need to adjust before it can be approved.
              </p>
            </div>

            {/* Fixed Timeline UI - Dots & Avatars perfectly aligned */}
            <div className="relative pt-6 w-full">
              {/* Background Connecting Vertical Line */}
              <div className="absolute left-[15px] top-[40px] bottom-[20px] w-[2px] bg-indigo-50 z-0" />

              <div className="flex flex-col gap-5 relative z-10 w-full">
                {[
                  {
                    name: "Monday",
                    time: "7.00 AM",
                    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
                    active: false,
                  },
                  {
                    name: "Thursday",
                    time: "7.00 AM",
                    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
                    active: true,
                  },
                  {
                    name: "Wednesday",
                    time: "7.00 AM",
                    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
                    active: false,
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    {/* Tiny Connective Node */}
                    <div className="w-8 flex justify-center flex-shrink-0">
                      <div
                        className={`w-[10px] h-[10px] rounded-full z-10 ${
                          item.active
                            ? "bg-rose-500 ring-4 ring-rose-100"
                            : "bg-indigo-300 border-[1.5px] border-white"
                        }`}
                      />
                    </div>

                    {/* Human Avatar */}
                    <div className="w-9 h-9 rounded-full overflow-hidden shadow-sm shrink-0">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 leading-none mb-1">
                        {item.name}
                      </h4>
                      <span className="text-[10px] text-gray-400 block font-normal leading-none">
                        {item.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
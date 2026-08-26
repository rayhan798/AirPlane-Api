"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, MoreVertical, Calendar, Clock, ArrowUp } from "lucide-react";

export default function HeroSection() {
  const [email, setEmail] = useState("");

  // Live Dynamic States for Dashboard Cards
  const [progress, setProgress] = useState(38);
  const [taskCount, setTaskCount] = useState(16);
  const [userBadge, setUserBadge] = useState(26);
  const [timeSpent, setTimeSpent] = useState({ hours: 7, mins: 24 });

  // Interactive Chart Dropdown & Data Mapping State
  const [selectedRange, setSelectedRange] = useState("Yearly");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const chartDataMap: Record<
    string,
    Array<{ month: string; height: number; val?: string; active?: boolean }>
  > = {
    Yearly: [
      { month: "Jan", height: 50 },
      { month: "Feb", height: 35 },
      { month: "Mar", height: 85, val: "+8", active: true },
      { month: "Apr", height: 58 },
      { month: "Jun", height: 78 },
    ],
    Monthly: [
      { month: "W1", height: 40 },
      { month: "W2", height: 90, val: "+12", active: true },
      { month: "W3", height: 60 },
      { month: "W4", height: 75 },
    ],
    "2026": [
      { month: "Q1", height: 70 },
      { month: "Q2", height: 95, val: "+15", active: true },
      { month: "Q3", height: 45 },
      { month: "Q4", height: 60 },
    ],
    "2025": [
      { month: "Jan", height: 30 },
      { month: "Feb", height: 50 },
      { month: "Mar", height: 65 },
      { month: "Apr", height: 80, val: "+5", active: true },
      { month: "May", height: 40 },
      { month: "Jun", height: 55 },
    ],
  };

  const [chartBars, setChartBars] = useState(chartDataMap["Yearly"]);

  // Range Change Handler
  const handleRangeChange = (range: string) => {
    setSelectedRange(range);
    setChartBars(chartDataMap[range] || chartDataMap["Yearly"]);
    setIsDropdownOpen(false);
  };

  // Bar Click Handler
  const handleBarClick = (clickedIndex: number) => {
    setChartBars((prevBars) =>
      prevBars.map((bar, index) => {
        if (index === clickedIndex) {
          const newHeight = Math.min(
            95,
            Math.max(30, bar.height + (Math.random() > 0.5 ? 15 : -15))
          );
          return {
            ...bar,
            height: newHeight,
            active: true,
            val: bar.val || "+3",
          };
        }
        return { ...bar, active: false, val: undefined };
      })
    );
    setTaskCount((prev) => prev + 1);
  };

  // Dynamic Live Real-Time Data Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 95 ? 35 : prev + 4));
      setUserBadge((prev) => (prev >= 99 ? 15 : prev + 1));

      // Subtle dynamic fluctuation for active bar
      setChartBars((prevBars) =>
        prevBars.map((bar) => ({
          ...bar,
          height: bar.active
            ? Math.floor(Math.random() * 12) + 78
            : bar.height,
        }))
      );

      setTimeSpent((prev) => {
        const nextMins = prev.mins + 1;
        if (nextMins >= 60) {
          return { hours: prev.hours + 1, mins: 0 };
        }
        return { ...prev, mins: nextMins };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#f2fbe8] pt-12 pb-20 px-4">
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200/80 rounded-full px-3 py-1 text-xs text-gray-600 font-medium shadow-sm">
            <span className="bg-[#5bc279] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
              New
            </span>
            <span>Smart task management</span>
          </div>
        </div>

        {/* Hero Title */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Where teams move <br />
            faster & work gets done
          </h1>
          <p className="mt-4 text-sm md:text-base text-gray-500 max-w-lg mx-auto font-normal leading-relaxed">
            Map out tasks, work together effortlessly, and follow progress <br className="hidden sm:inline" />
            all from one beautifully unified tool.
          </p>
        </div>

        {/* Subscribe Input */}
        <div className="max-w-md mx-auto mb-16 relative">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center bg-[#f8f9f2] border border-gray-200 rounded-full p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-indigo-200 transition"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Business email address"
              className="w-full bg-transparent px-4 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#6355ff] hover:bg-[#5243f0] text-white font-medium text-xs px-5 py-2.5 rounded-full transition-all shrink-0 shadow-sm"
            >
              Subscribe now
            </button>
          </form>

          {/* Sticky Note Badge */}
          <motion.div
            animate={{ y: [0, -4, 0], rotate: [-12, -10, -12] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -left-16 sm:-left-24 top-2 hidden sm:block pointer-events-none select-none z-20"
          >
            <div className="bg-[#e9f244] text-slate-800 text-[10px] font-bold p-3 rounded-sm shadow-md rotate-[-12deg] w-20 leading-tight relative">
              <span className="text-[8px] bg-indigo-600 text-white p-0.5 rounded-full absolute -top-1 -left-1">⚡</span>
              getting business done!
            </div>
          </motion.div>
        </div>

        {/* Live Dynamic Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end max-w-5xl mx-auto">
          {/* Left Column */}
          <div className="md:col-span-4 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-slate-800 font-bold">
                  <span className="w-4 h-4 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Design branding</h3>
                  <p className="text-xs text-gray-400">Teacher : Jack Wins</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-400 font-medium mb-1.5">
                  <span>Progress</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={progress}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-slate-800 font-semibold"
                    >
                      {progress}%
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="bg-[#5bc279] h-full rounded-full"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              transition={{ delay: 0.1 }}
              className="bg-white p-3 px-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-orange-200 overflow-hidden relative border border-gray-200">
                  <div className="w-full h-full bg-[#f4a261] flex items-center justify-center font-bold text-xs text-white">
                    WH
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">William Hazard</h4>
                  <p className="text-[11px] text-gray-400">Toxci Co</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-400 block mb-0.5">Just now</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={userBadge}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded-full inline-block"
                  >
                    {userBadge}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Center Column: Task Completed Bar Chart */}
          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative transition-shadow hover:shadow-md"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="font-bold text-slate-900 text-xl tracking-tight">Task completed</h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={taskCount}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="bg-slate-900 text-white text-xs font-bold px-2 py-0.5 rounded-full"
                      >
                        {taskCount}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-xs text-gray-400 font-medium">Best result</span>
                  </div>
                </div>

                {/* Dropdown Selector */}
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-1.5 text-xs font-medium text-gray-500 bg-gray-100/80 hover:bg-gray-100 px-3 py-1.5 rounded-xl transition active:scale-95"
                  >
                    <span>{selectedRange}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-28 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-30"
                      >
                        {["Yearly", "Monthly", "2026", "2025"].map((range) => (
                          <button
                            key={range}
                            onClick={() => handleRangeChange(range)}
                            className="w-full text-left px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50 flex items-center justify-between transition"
                          >
                            <span>{range}</span>
                            {selectedRange === range && <Check className="w-3 h-3 text-[#5bc279]" />}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Dynamic Pixel-Matched Chart Bars */}
              <div className="flex items-end justify-between h-44 pt-6 px-1 relative">
                {chartBars.map((bar, index) => (
                  <div
                    key={index}
                    onClick={() => handleBarClick(index)}
                    className="flex flex-col items-center gap-3 relative group cursor-pointer"
                  >
                    {/* Floating Value Badge */}
                    {bar.val && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-3.5 right-[-6px] bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white z-10 shadow-sm"
                      >
                        {bar.val}
                      </motion.span>
                    )}

                    {/* Bar Line Container */}
                    <div className="h-32 w-10 flex items-end justify-center">
                      <motion.div
                        className={`w-10 rounded-2xl transition-colors duration-200 ${
                          bar.active ? "bg-[#55a868]" : "bg-[#f4f4f4] group-hover:bg-gray-200"
                        }`}
                        animate={{ height: `${bar.height}%` }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        whileTap={{ scaleY: 0.95 }}
                      />
                    </div>

                    {/* X-Axis Label */}
                    <span
                      className={`text-xs transition-colors ${
                        bar.active ? "text-slate-800 font-semibold" : "text-gray-400 group-hover:text-gray-600"
                      }`}
                    >
                      {bar.month}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-4 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              transition={{ delay: 0.3 }}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={`${timeSpent.hours}-${timeSpent.mins}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-2xl font-extrabold text-slate-900"
                  >
                    {timeSpent.hours}h {timeSpent.mins < 10 ? `0${timeSpent.mins}` : timeSpent.mins}m
                  </motion.h3>
                </AnimatePresence>
                <p className="text-xs text-gray-400">Average time spent</p>
              </div>
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-xl select-none"
              >
                ⏰
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              transition={{ delay: 0.4 }}
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative transition-shadow hover:shadow-md"
            >
              <motion.div
                animate={{ y: [0, -3, 0], rotate: [6, 8, 6] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-3 right-8 bg-white border border-gray-200 p-1.5 shadow-sm rounded"
              >
                <div className="w-4 h-3 border-b-2 border-r-2 border-slate-700" />
              </motion.div>

              <div className="flex justify-between items-start mb-3">
                <div className="w-8 h-8 rounded-full bg-[#5bc279]/20 text-[#5bc279] flex items-center justify-center font-bold text-xs">
                  00
                </div>
                <button className="text-gray-300 hover:text-gray-500 transition">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <h4 className="font-bold text-slate-900 text-sm mb-1">Technical meeting</h4>
              <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                This is the result of exploration today. I've made desktop applications task
              </p>

              <div className="flex items-center gap-4 text-[11px] text-gray-400 pt-2 border-t border-gray-50">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>August 26, 2026</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  <span>06.00 PM</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll To Top Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={scrollToTop}
            className="bg-[#6355ff] hover:bg-[#5243f0] text-white p-3 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95 flex items-center justify-center"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Rocket, ArrowLeft, Home, Compass } from "lucide-react";
import { useRouter } from "next/navigation"; 

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center p-4 text-center overflow-hidden font-sans relative">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-100 rounded-full blur-3xl pointer-events-none opacity-60" />

      {/* Floating Icon Animation */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [-15, 0, -15] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-6 z-10"
      >
        <div className="h-28 w-28 bg-white border border-gray-200/80 rounded-[36px] flex items-center justify-center shadow-xl relative">
          <Compass className="h-14 w-14 text-[#5f3df0]" />
        </div>
        
        {/* Animated Rocket Badge */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-2 -right-2 bg-[#5f3df0] text-white p-2.5 rounded-full shadow-lg flex items-center justify-center"
        >
          <Rocket className="h-4 w-4" />
        </motion.div>
      </motion.div>

      {/* 404 Text Animation */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-[9rem] md:text-[11rem] font-black text-slate-200/70 select-none leading-none relative z-0"
      >
        404
      </motion.h1>

      {/* Content Section */}
      <div className="relative -mt-14 md:-mt-16 space-y-2 px-2 z-10">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight"
        >
          Lost in space?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-500 max-w-sm mx-auto text-sm md:text-base leading-relaxed"
        >
          The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track!
        </motion.p>
      </div>

    {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center w-full max-w-md z-10"
      >
        <Button
          asChild
          className="w-full sm:w-1/2 bg-[#0d0f17] hover:bg-black text-white font-medium py-3.5 h-auto rounded-full shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm"
        >
          <Link href="/">
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </Button>
        
        <Button
          variant="outline"
          onClick={() => router.back()}
          className="w-full sm:w-1/2 h-11 rounded-full border-gray-200 bg-white hover:bg-gray-50 text-slate-700 font-medium flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Go Back</span>
        </Button>
      </motion.div>

      {/* Subtle background branding */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-6 flex items-center gap-2 select-none z-10"
      >
        <span className="font-bold tracking-tight text-lg text-slate-400">
          to<span className="text-[#5f3df0]">xci</span>
        </span>
      </motion.div>
    </div>
  );
}
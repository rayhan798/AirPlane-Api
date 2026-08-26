"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCcw, Home, Rocket } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen w-full bg-[#f8f9fa] flex flex-col items-center justify-center p-6 md:p-10 font-sans relative overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-100 rounded-full blur-3xl pointer-events-none opacity-60" />

      {/* Animated Icon Container */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          delay: 0.1 
        }}
        className="relative mb-6"
      >
        <div className="h-28 w-28 bg-white border border-gray-200/80 rounded-[36px] flex items-center justify-center shadow-xl relative z-10">
          <AlertTriangle className="h-12 w-12 text-[#5f3df0]" />
        </div>
        
        {/* Floating Rocket Badge */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-3 -right-3 bg-[#5f3df0] text-white p-2.5 rounded-full shadow-lg z-20 flex items-center justify-center"
        >
          <Rocket className="h-4 w-4" />
        </motion.div>
      </motion.div>

      {/* Error Message Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center space-y-2 max-w-md relative z-10"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Oops! Something went wrong
        </h2>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
          Don&apos;t worry, it&apos;s likely a temporary glitch. Our system is working hard to fix it!
        </p>
        
        {error.digest && (
          <p className="text-[11px] text-gray-400 font-mono mt-3 uppercase tracking-wider bg-white py-1 px-3 rounded-full inline-block border border-gray-200/60 shadow-sm">
            Error ID: {error.digest}
          </p>
        )}
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row gap-3 mt-8 w-full max-w-sm relative z-10"
      >
        <Button
          onClick={() => reset()}
          className="w-full bg-[#0d0f17] hover:bg-black text-white font-medium py-3.5 h-auto rounded-full shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm"
        >
          <RefreshCcw className="h-4 w-4" />
          <span>Try Again</span>
        </Button>

        <Button
          variant="outline"
          asChild
          className="w-full h-11 rounded-full border-gray-200 bg-white hover:bg-gray-50 text-slate-700 font-medium flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer text-sm"
        >
          <Link href="/">
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </Button>
      </motion.div>

      {/* Development Mode Error Stack Details */}
      {process.env.NODE_ENV === 'development' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-10 p-4 bg-white border border-red-100 rounded-2xl max-w-xl w-full overflow-auto shadow-sm relative z-10"
        >
          <p className="text-xs font-semibold text-red-600 mb-1 uppercase tracking-wider">Development Error Details:</p>
          <p className="text-red-500 text-xs font-mono break-all">{error.message}</p>
        </motion.div>
      )}
    </div>
  );
}
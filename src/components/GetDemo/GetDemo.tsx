"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans flex items-center justify-center">
      <div className="max-w-xl w-full bg-white p-8 md:p-12 rounded-[32px] border border-slate-200/80 shadow-sm space-y-8">
        
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Interactive Demo
          </div>
          <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">
            Experience toxci in Action
          </h1>
          <p className="text-slate-500 text-sm">
            Fill in your details below to get instant access to our sandbox environment or schedule a live walkthrough with our team.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
            <h3 className="font-bold text-lg">Demo Request Received!</h3>
            <p className="text-xs text-emerald-700">
              We have sent the sandbox credentials and dashboard access link to your email. Please check your inbox.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Full Name</label>
              <input 
                type="text" 
                required 
                placeholder="Rayhan" 
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#5f3df0]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Work Email</label>
              <input 
                type="email" 
                required 
                placeholder="rayhan@example.com" 
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#5f3df0]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Company / Project Name</label>
              <input 
                type="text" 
                placeholder="Toxci Inc." 
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#5f3df0]"
              />
            </div>

            <Button type="submit" className="w-full rounded-2xl bg-[#5f3df0] hover:bg-[#4f31d0] text-white py-6 text-sm font-medium">
              Access Instant Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        )}

      </div>
    </div>
  );
}
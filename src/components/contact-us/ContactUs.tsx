'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-12 px-6 md:px-10 font-sans flex items-center justify-center">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 md:p-10 rounded-[32px] border border-gray-200/80 shadow-xl">
        
        {/* Left Info */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Get in touch</h1>
            <p className="text-gray-500 text-sm leading-relaxed">
              Have a question or want to work together? Drop us a message and we&apos;ll get back to you shortly.
            </p>
          </div>

          <div className="space-y-4 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-indigo-50 rounded-full flex items-center justify-center text-[#5f3df0]">
                <Mail className="h-4 w-4" />
              </div>
              <span>support@toxci.com</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-indigo-50 rounded-full flex items-center justify-center text-[#5f3df0]">
                <Phone className="h-4 w-4" />
              </div>
              <span>+880 1234 567890</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-indigo-50 rounded-full flex items-center justify-center text-[#5f3df0]">
                <MapPin className="h-4 w-4" />
              </div>
              <span>Chattogram, Bangladesh</span>
            </div>
          </div>

          <div>
            <Link href="/" className="text-xs font-semibold text-[#5f3df0] hover:underline">
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Right Form */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4 flex flex-col justify-center">
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-gray-700 uppercase tracking-wider">Your Name</label>
            <Input placeholder="John Doe" className="bg-[#f8f9fa] border-gray-200 rounded-full py-3 h-auto text-sm" />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-gray-700 uppercase tracking-wider">Email Address</label>
            <Input type="email" placeholder="name@example.com" className="bg-[#f8f9fa] border-gray-200 rounded-full py-3 h-auto text-sm" />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-gray-700 uppercase tracking-wider">Message</label>
            <textarea 
              rows={4} 
              placeholder="Write your message here..." 
              className="w-full bg-[#f8f9fa] text-slate-800 placeholder-gray-400 p-4 rounded-2xl text-[14px] outline-none border border-gray-200 transition-all focus:bg-white focus:ring-2 focus:ring-[#5f3df0]/30 focus:border-[#5f3df0]" 
            />
          </div>

          <Button type="submit" className="w-full bg-[#0d0f17] hover:bg-black text-white font-medium py-3.5 h-auto rounded-full shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-sm">
            <span>Send Message</span>
            <Send className="h-4 w-4" />
          </Button>
        </form>

      </div>
    </div>
  );
}
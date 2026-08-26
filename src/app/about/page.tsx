import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Rocket, ShieldCheck, Zap, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-12 px-6 md:px-10 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Rocket className="h-3.5 w-3.5" /> About toxci
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Building the future of web experiences
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            We are dedicated to crafting high-performance, sleek, and user-centric applications that empower modern businesses and users.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-sm space-y-3">
            <div className="h-10 w-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Lightning Fast</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Optimized for speed and performance, ensuring a seamless experience across all devices.</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-sm space-y-3">
            <div className="h-10 w-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Secure & Reliable</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Built with top-tier security standards and modern authentication protocols to protect data.</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-sm space-y-3">
            <div className="h-10 w-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">User Focused</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Designed keeping the user experience at the core, featuring clean and intuitive interfaces.</p>
          </div>
        </div>

        {/* Back Home CTA */}
        <div className="text-center pt-4">
          <Button asChild className="bg-[#0d0f17] hover:bg-black text-white font-medium px-8 py-3.5 h-auto rounded-full shadow-md transition-all">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>

      </div>
    </div>
  );
}
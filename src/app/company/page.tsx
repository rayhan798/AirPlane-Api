import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, Rocket, Users, Target } from "lucide-react";

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Rocket className="h-3.5 w-3.5" /> Company Profile
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
            Empowering Digital Innovation
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            toxci is a next-generation platform designed to accelerate workflows, deliver deep analytics, and scale businesses worldwide.
          </p>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl">Our Mission</h3>
            <p className="text-gray-500 text-sm leading-relaxed">To build seamless tools that simplify complexity and boost productivity for teams of all sizes.</p>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Rocket className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl">Our Vision</h3>
            <p className="text-gray-500 text-sm leading-relaxed">To become the global standard for high-performance enterprise solutions and digital experiences.</p>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl">Our Culture</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Driven by curiosity, ownership, and an unyielding commitment to design excellence and user satisfaction.</p>
          </div>
        </div>

        {/* Explore Sub-links CTA */}
        <div className="bg-white border border-gray-200/80 rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold text-slate-900">Want to know more?</h2>
            <p className="text-gray-500 text-sm">Explore our journey, check out open career roles, or meet the amazing team.</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild variant="outline" className="rounded-full border-gray-200 hover:bg-indigo-50 hover:text-[#5f3df0]">
              <Link href="/about">About Us</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-gray-200 hover:bg-indigo-50 hover:text-[#5f3df0]">
              <Link href="/careers">Careers</Link>
            </Button>
            <Button asChild className="rounded-full bg-[#0d0f17] hover:bg-black text-white">
              <Link href="/team">Our Team</Link>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, BookOpen, ShieldCheck, Zap, CreditCard, ArrowRight } from "lucide-react";

export default function HelpCenterPage() {
  const topics = [
    { icon: <Zap className="h-6 w-6 text-[#5f3df0]" />, title: "Getting Started", desc: "Learn the basics of setting up your account and projects." },
    { icon: <CreditCard className="h-6 w-6 text-[#5f3df0]" />, title: "Billing & Subscriptions", desc: "Manage payment methods, invoices, and plan upgrades." },
    { icon: <ShieldCheck className="h-6 w-6 text-[#5f3df0]" />, title: "Security & Privacy", desc: "Understand how we protect your data and API credentials." },
    { icon: <BookOpen className="h-6 w-6 text-[#5f3df0]" />, title: "API & Integrations", desc: "Connect third-party webhooks and services seamlessly." },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header & Search */}
        <div className="text-center space-y-6 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            Help Center
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            How can we assist you today?
          </h1>
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search for answers, guides, or features..." 
              className="w-full bg-white border border-gray-200 rounded-full py-4 pl-12 pr-6 text-sm text-slate-900 focus:outline-none focus:border-[#5f3df0] shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all cursor-pointer group">
              <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                {topic.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">{topic.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{topic.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="bg-white border border-gray-200/80 rounded-[32px] p-8 md:p-12 text-center space-y-4 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Still can't find what you're looking for?</h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">Our support crew is always online to help you troubleshoot any issues.</p>
          <div className="pt-2">
            <Button asChild className="rounded-full bg-[#0d0f17] hover:bg-black text-white px-8">
              <Link href="/contact">Contact Support</Link>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
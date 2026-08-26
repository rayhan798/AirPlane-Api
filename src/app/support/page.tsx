import Link from "next/link";
import { HelpCircle, Mail, MessageSquare } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            24/7 Assistance
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            How can we help you?
          </h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Our support team is always here to resolve your issues and answer your questions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/help" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <HelpCircle className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">Help Center</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Browse articles and troubleshooting guides.</p>
          </Link>

          <Link href="/contact" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">Contact Us</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Send us a direct message and we'll reply shortly.</p>
          </Link>

          <Link href="/faq" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">FAQ</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Find quick answers to commonly asked questions.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
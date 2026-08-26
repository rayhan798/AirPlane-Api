import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BarChart3, Cpu, Layers, ArrowRight } from "lucide-react";

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            Platform Capabilities
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Built for maximum scale & speed
          </h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Explore our advanced suite of features designed to handle high-load production environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/features/analytics" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">Analytics</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Real-time metrics, comprehensive logging, and detailed business insights.</p>
          </Link>

          <Link href="/features/automation" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Cpu className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">Automation</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Automate repetitive workflows and background worker queues effortlessly.</p>
          </Link>

          <Link href="/features/integrations" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Layers className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">Integrations</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Connect with hundreds of third-party tools via robust APIs and webhooks.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
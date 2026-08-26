import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Layers, CheckCircle2, ArrowRight, ShieldCheck, Zap, Database, Globe, Lock } from "lucide-react";

export default function IntegrationsPage() {
  const integrations = [
    {
      name: "PostgreSQL & Prisma",
      category: "Database & ORM",
      desc: "Robust relational database setup with modular ORM queries and automatic migrations.",
      status: "Connected",
      icon: <Database className="h-6 w-6 text-[#5f3df0]" />
    },
    {
      name: "Stripe Payments",
      category: "Billing & Subscriptions",
      desc: "Secure checkout sessions, webhook triggers for plan upgrades, and invoice generation.",
      status: "Connected",
      icon: <Zap className="h-6 w-6 text-[#5f3df0]" />
    },
    {
      name: "Vercel Hosting & CDN",
      category: "Infrastructure",
      desc: "Global deployment edge network with automatic SSL, CI/CD pipelines, and preview branches.",
      status: "Connected",
      icon: <Globe className="h-6 w-6 text-[#5f3df0]" />
    },
    {
      name: "GitHub Version Control",
      category: "Development",
      desc: "Repository workflow automation, pull request status checks, and issue tracking.",
      status: "Connected",
      icon: <Layers className="h-6 w-6 text-[#5f3df0]" />
    },
    {
      name: "JWT & NextAuth",
      category: "Security & Auth",
      desc: "Secure token verification, session handling, and role-based access control middleware.",
      status: "Available",
      icon: <Lock className="h-6 w-6 text-[#5f3df0]" />
    },
    {
      name: "Discord Webhooks",
      category: "Notifications",
      desc: "Instant system alerts, error logging broadcasts, and activity feed notifications.",
      status: "Available",
      icon: <ShieldCheck className="h-6 w-6 text-[#5f3df0]" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Layers className="h-3.5 w-3.5" /> Ecosystem Integrations
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
            Connect Your Favorite Tools
          </h1>
          <p className="text-slate-500 text-base md:text-lg">
            Supercharge your workflow by plugging in secure databases, billing processors, hosting providers, and communication channels.
          </p>
        </div>

        {/* Custom Integration Request Banner */}
        <div className="bg-[#0d0f17] text-white p-8 md:p-10 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-semibold text-[#5f3df0] uppercase tracking-wider">Custom Webhooks</span>
            <h2 className="text-2xl font-bold">Need a specialized integration?</h2>
            <p className="text-slate-400 text-sm max-w-lg">Build custom API connectors or connect proprietary enterprise webhooks effortlessly.</p>
          </div>
          <div>
            <Button asChild className="rounded-full bg-[#5f3df0] hover:bg-[#4f31d0] text-white px-6">
              <Link href="/contact">Request Integration <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-[32px] border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-6 hover:border-[#5f3df0] transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${item.status === 'Connected' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                    {item.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-semibold text-[#5f3df0] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-slate-950 text-xl group-hover:text-[#5f3df0] transition-colors">
                    {item.name}
                  </h3>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Button variant="outline" className="w-full rounded-full border-slate-200 hover:bg-indigo-50 hover:text-[#5f3df0] text-xs">
                  {item.status === 'Connected' ? 'Configure' : 'Connect Now'}
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
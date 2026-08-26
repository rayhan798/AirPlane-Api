import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Cpu, Zap, ArrowRight, Play, CheckCircle2, GitBranch, Webhook, Clock } from "lucide-react";

export default function AutomationPage() {
  const workflows = [
    {
      title: "Real-time Webhook Sync",
      trigger: "On Database Mutation (Prisma)",
      action: "Trigger external API & send Discord alert",
      status: "Active",
      icon: <Webhook className="h-6 w-6 text-[#5f3df0]" />
    },
    {
      title: "Automated User Onboarding",
      trigger: "On User Registration / Signup",
      action: "Send welcome email sequence & provision dashboard",
      status: "Active",
      icon: <Zap className="h-6 w-6 text-[#5f3df0]" />
    },
    {
      title: "Scheduled Analytics Backup",
      trigger: "Every Sunday at 00:00 UTC",
      action: "Export database metrics to secure cloud storage",
      status: "Paused",
      icon: <Clock className="h-6 w-6 text-[#5f3df0]" />
    },
    {
      title: "Stripe Payment Reconciliation",
      trigger: "On Successful Checkout / Subscription",
      action: "Upgrade user plan tier & generate PDF invoice",
      status: "Active",
      icon: <GitBranch className="h-6 w-6 text-[#5f3df0]" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Cpu className="h-3.5 w-3.5" /> Workflow Automation
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
            Streamline Tasks with Smart Triggers
          </h1>
          <p className="text-slate-500 text-base md:text-lg">
            Build, monitor, and scale custom event-driven automation workflows to keep your backend systems synchronized seamlessly.
          </p>
        </div>

        {/* Quick Action Banner */}
        <div className="bg-[#0d0f17] text-white p-8 md:p-10 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-semibold text-[#5f3df0] uppercase tracking-wider">Builder Engine</span>
            <h2 className="text-2xl font-bold">Create your custom event pipeline</h2>
            <p className="text-slate-400 text-sm max-w-lg">Combine multiple triggers and actions using our visual pipeline runner.</p>
          </div>
          <div>
            <Button asChild className="rounded-full bg-[#5f3df0] hover:bg-[#4f31d0] text-white px-6">
              <Link href="#">New Workflow <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>

        {/* Workflows List Grid */}
        <div className="space-y-4">
          {workflows.map((wf, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 md:p-8 rounded-[32px] border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#5f3df0] transition-all group"
            >
              <div className="flex items-start gap-5">
                <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
                  {wf.icon}
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-slate-950 text-xl group-hover:text-[#5f3df0] transition-colors">
                      {wf.title}
                    </h3>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${wf.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                      {wf.status}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs font-medium">
                    <strong className="text-slate-600">Trigger:</strong> {wf.trigger}
                  </p>
                  <p className="text-slate-500 text-sm">
                    <strong className="text-slate-700">Action:</strong> {wf.action}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end md:self-auto">
                <Button variant="outline" className="rounded-full border-slate-200 hover:bg-indigo-50 hover:text-[#5f3df0] text-xs">
                  Configure
                </Button>
                <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-[#5f3df0] hover:text-white cursor-pointer transition-all">
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
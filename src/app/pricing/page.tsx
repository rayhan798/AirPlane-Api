import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Zap } from "lucide-react";

export default function PricingPage() {
  const plans = [
    { name: "Starter", price: "$19", desc: "Perfect for individuals and small side-projects.", features: ["Up to 5 projects", "Basic Analytics", "Community Support", "Standard Speed"] },
    { name: "Pro", price: "$49", desc: "Ideal for growing teams and serious developers.", features: ["Unlimited projects", "Advanced Analytics", "Priority Support", "Lightning Fast API", "Custom Domains"], popular: true },
    { name: "Enterprise", price: "$199", desc: "For large-scale organizations requiring custom power.", features: ["Dedicated Infrastructure", "24/7 Phone & Email Support", "Custom Security Protocols", "SLA Guarantee"] },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Zap className="h-3.5 w-3.5" /> Flexible Plans
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Simple, transparent pricing
          </h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Choose the plan that fits your workflow. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className={`bg-white p-8 rounded-[32px] border ${plan.popular ? 'border-[#5f3df0] ring-2 ring-[#5f3df0]/20 shadow-xl' : 'border-gray-200/80 shadow-sm'} flex flex-col justify-between space-y-6 relative`}>
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#5f3df0] text-white text-xs font-semibold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-2xl">{plan.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{plan.desc}</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                  <span className="text-gray-500 text-sm">/month</span>
                </div>
                <ul className="space-y-3 pt-4 border-t border-gray-100">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="h-4 w-4 text-[#5f3df0] flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button className={`w-full rounded-full py-3 h-auto font-medium text-sm ${plan.popular ? 'bg-[#5f3df0] hover:bg-indigo-700 text-white' : 'bg-[#0d0f17] hover:bg-black text-white'}`}>
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
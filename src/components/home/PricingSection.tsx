"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

type Currency = "USD" | "EUR" | "GBP";

interface Plan {
  id: string;
  name: string;
  prices: {
    USD: { monthly: number; yearly: number; symbol: string };
    EUR: { monthly: number; yearly: number; symbol: string };
    GBP: { monthly: number; yearly: number; symbol: string };
  };
  description: string;
  buttonText: string;
  buttonLink: string;
  isPopular?: boolean;
  features: string[];
  footerNote: string;
}

const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    prices: {
      USD: { monthly: 89, yearly: 75, symbol: "$" },
      EUR: { monthly: 89, yearly: 75, symbol: "€" },
      GBP: { monthly: 79, yearly: 65, symbol: "£" },
    },
    description:
      "For growing startups that are starting to track and grow their task manage",
    buttonText: "Start for free",
    buttonLink: "/pricing/checkout?plan=starter",
    isPopular: false,
    features: [
      "Real-time collaboration",
      "Unlimited projects & tasks",
      "Advanced task automation",
      "Team roles & permission control",
      "AI-Powered task assistant",
    ],
    footerNote: "Best for personal use, students",
  },
  {
    id: "growth",
    name: "Growth",
    prices: {
      USD: { monthly: 199, yearly: 169, symbol: "$" },
      EUR: { monthly: 199, yearly: 169, symbol: "€" },
      GBP: { monthly: 179, yearly: 149, symbol: "£" },
    },
    description:
      "For growing startups that are starting to track and grow their task manage",
    buttonText: "Choose growth",
    buttonLink: "/pricing/checkout?plan=growth",
    isPopular: true,
    features: [
      "Gantt charts & timeline view",
      "Time tracking & productivity reports",
      "Kanban, calendar & list views",
      "File sharing & cloud storage",
      "Integrations with popular tools",
    ],
    footerNote: "Best for freelancers, small businesses",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    prices: {
      USD: { monthly: 999, yearly: 849, symbol: "$" },
      EUR: { monthly: 999, yearly: 849, symbol: "€" },
      GBP: { monthly: 899, yearly: 759, symbol: "£" },
    },
    description:
      "For growing startups that are starting to track and grow their task manage",
    buttonText: "Contact sale",
    buttonLink: "/pricing/checkout?plan=enterprise",
    isPopular: false,
    features: [
      "Custom branding & label options",
      "Dedicated account manager",
      "Unlimited team members",
      "Two factor authentication (2FA)",
      "(SLA) Based priority support",
    ],
    footerNote: "Best for large teams, agencies",
  },
];

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [currency, setCurrency] = useState<Currency>("EUR");

  return (
    <section className="min-h-screen w-full bg-[#f6f7fb] text-slate-900 py-20 px-4 md:px-8 flex flex-col items-center justify-center font-sans">
      <div className="max-w-6xl w-full mx-auto">
        
        {/* --- Top Title Header --- */}
        <div className="text-center mb-10">
          <span className="text-xs md:text-sm font-semibold text-gray-500 mb-2 block tracking-tight">
            Innovation that scales
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Transparent plans. Trusted value.
          </h1>
        </div>

        {/* --- Controls Bar (Billing Toggle & Currency Picker) --- */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-200/70 rounded-full p-2 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto shadow-sm">
          
          {/* Monthly / Yearly Switcher */}
          <div className="flex items-center gap-2">
            <div className="bg-gray-100 p-1 rounded-full flex items-center">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  billingCycle === "monthly"
                    ? "bg-[#5b46f6] text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Pay monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  billingCycle === "yearly"
                    ? "bg-[#5b46f6] text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Pay yearly
              </button>
            </div>
            <span className="text-xs font-semibold text-gray-500 pl-2">
              Save up to 15% off
            </span>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-4 px-4 text-xs font-medium text-gray-600">
            {(["USD", "EUR", "GBP"] as Currency[]).map((cur) => (
              <label
                key={cur}
                className="flex items-center gap-1.5 cursor-pointer hover:text-slate-900 transition-colors"
              >
                <input
                  type="radio"
                  name="currency"
                  value={cur}
                  checked={currency === cur}
                  onChange={() => setCurrency(cur)}
                  className="w-3.5 h-3.5 text-[#5b46f6] focus:ring-[#5b46f6] cursor-pointer"
                />
                <span className={currency === cur ? "font-bold text-slate-900" : ""}>
                  {cur}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* --- Pricing Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan) => {
            const currentPrice =
              billingCycle === "monthly"
                ? plan.prices[currency].monthly
                : plan.prices[currency].yearly;
            const symbol = plan.prices[currency].symbol;

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className={`bg-white rounded-3xl p-8 flex flex-col justify-between border shadow-sm transition-all duration-300 relative ${
                  plan.isPopular
                    ? "border-gray-200 ring-1 ring-gray-100 shadow-md"
                    : "border-gray-100"
                }`}
              >
                <div>
                  {/* Plan Name */}
                  <h3 className="text-lg font-bold text-slate-900 mb-3">
                    {plan.name}
                  </h3>

                  {/* Pricing */}
                  <div className="flex items-baseline mb-4">
                    <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                      {symbol}
                      {currentPrice}
                    </span>
                    <span className="text-xs text-gray-500 ml-1.5 font-medium">
                      per month
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-500 leading-relaxed font-normal mb-8">
                    {plan.description}
                  </p>

                  {/* Action Link Button -> Goes to Pricing/Checkout page */}
                  <Link href={plan.buttonLink} className="block w-full mb-8">
                    <button
                      className={`w-full py-3.5 px-6 rounded-full text-xs font-bold transition-all duration-200 active:scale-98 ${
                        plan.isPopular
                          ? "bg-[#16131c] text-white hover:bg-slate-800 shadow-md"
                          : "bg-white text-slate-900 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {plan.buttonText}
                    </button>
                  </Link>

                  {/* Feature List */}
                  <div className="space-y-3.5">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600 font-medium leading-snug">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Note */}
                <div className="pt-8 mt-8 border-t border-gray-100 text-center">
                  <span className="text-[11px] font-semibold text-gray-500">
                    {plan.footerNote}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0); // প্রথমটি ডিফল্টভাবে খোলা থাকবে

  const toggleFAQ = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  const faqs = [
    { 
      q: "What is toxci and how does it work?", 
      a: "toxci is a comprehensive full-stack digital platform designed to build, scale, and monitor modern web applications seamlessly." 
    },
    { 
      q: "How can I upgrade or downgrade my plan?", 
      a: "You can change your subscription plan at any time from your account billing dashboard with a single click." 
    },
    { 
      q: "Is there a free trial available?", 
      a: "Yes, we offer a 14-day free trial on all our Pro plans so you can test out the premium features risk-free." 
    },
    { 
      q: "How do I contact customer support?", 
      a: "You can reach out via our contact page or email us directly at support@toxci.com for immediate assistance." 
    },
    { 
      q: "Can I cancel my subscription anytime?", 
      a: "Absolutely. There are no hidden fees or lock-in contracts. You can cancel instantly from your settings." 
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <HelpCircle className="h-3.5 w-3.5" /> FAQ
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Find quick answers to common questions about our platform, billing, and features.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                onClick={() => toggleFAQ(idx)}
                className="bg-white p-6 md:p-8 rounded-[32px] border border-gray-200/80 shadow-sm cursor-pointer transition-all hover:border-[#5f3df0]"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-bold text-slate-900 text-lg md:text-xl">{faq.q}</h3>
                  <div className={`h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center text-[#5f3df0] transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </div>
                
                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-gray-100 text-gray-500 text-sm md:text-base leading-relaxed animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
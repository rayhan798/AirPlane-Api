"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FaqItem {
  id: number;
  question: string;
  answerUpper: string; // FAQ উত্তর অংশের ওপরের মেইন বিবরণ টেক্সট
  points?: string[];
}

const faqData: FaqItem[] = [
  {
    id: 1,
    question: "What automation features reduce manual work?",
    answerUpper:
      "Yes — there are several mobile apps designed for task management so you can manage work on the go. Many popular task management SaaS platforms offer.",
    points: [
      "Create, assign & update tasks on the go",
      "Flexible view & quick accessibility",
      "Real-time notifications & sync",
    ],
  },
  {
    id: 2,
    question: "Is there a mobile app for managing tasks on the go?",
    answerUpper:
      "Yes — there are several mobile apps designed for task management so you can manage work on the go. Many popular task management SaaS platforms offer.",
  },
  {
    id: 3,
    question: "Can AI help prioritize tasks or analyze workload?",
    answerUpper:
      "Yes — there are several mobile apps designed for task management so you can manage work on the go. Many popular task management SaaS platforms offer.",
  },
  {
    id: 4,
    question: "Do you provide real-time reporting and performance insights?",
    answerUpper:
      "Yes — there are several mobile apps designed for task management so you can manage work on the go. Many popular task management SaaS platforms offer.",
  },
  {
    id: 5,
    question: "How does your platform help teams collaborate better?",
    answerUpper:
      "Yes — there are several mobile apps designed for task management so you can manage work on the go. Many popular task management SaaS platforms offer.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="min-h-screen w-full bg-[#fdfdfd] text-[#111827] py-24 px-6 md:px-16 flex items-center justify-center font-sans overflow-hidden">
      <div className="max-w-[1240px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* --- LEFT COLUMN --- */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            {/* Tag */}
            <div className="inline-block border border-dashed border-gray-300 text-gray-700 text-[13px] font-medium px-4 py-1.5 rounded-full mb-8 bg-white">
              Our faq
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-[52px] font-bold text-slate-900 tracking-tight leading-[1.12] mb-5">
              What client <span className="text-[#5c46ff]">asking?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-[15px] text-gray-500 font-normal leading-relaxed max-w-[380px] mb-8">
              Connect Analytics with your favourite tools to streamline workflows and keep everything running smoothly.
            </p>

            {/* Contact Button */}
            <button className="bg-[#5c46ff] hover:bg-[#4b35ee] text-white text-[14px] font-semibold px-7 py-3 rounded-full shadow-md shadow-indigo-200 transition-all active:scale-95">
              Contact us
            </button>
          </div>

          {/* Yellow Micro Note */}
          <div className="relative mt-2 ml-auto mr-24 lg:mr-20 pt-0">
            {/* Projection Shadow */}
            <div 
              className="absolute left-[34px] top-[10px] w-[80px] h-[75px] bg-slate-900/35 blur-[10px] rounded-md pointer-events-none"
              style={{
                transform: "rotate(-18deg) skewX(28deg) scaleY(0.65)",
                transformOrigin: "top left"
              }}
            />

            {/* Micro Sticky Note */}
            <div className="relative w-[85px] h-[90px] bg-[#ebf72c] rounded-[2px] p-1.5 shadow-2xs transform -rotate-[16deg] flex items-center justify-center select-none border-t border-l border-yellow-200/50">
              <p 
                className="text-[10px] font-bold text-slate-800 text-center leading-[1.1] tracking-tight font-sans"
                style={{
                  fontFamily: "'Caveat', 'Dancing Script', cursive, sans-serif",
                  transform: "rotate(2deg)"
                }}
              >
                getting<br />
                businesses<br />
                paid
              </p>

              {/* Icon Badge */}
              <div className="absolute -left-2.5 bottom-2.5 w-5 h-5 bg-[#5c46ff] rounded-full flex items-center justify-center shadow-md border-[1.5px] border-white">
                <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: Accordion --- */}
        <div className="lg:col-span-7 space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`bg-white rounded-[20px] transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border border-gray-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.07)]"
                    : "border border-gray-200/80 shadow-2xs hover:border-gray-300"
                }`}
              >
                {/* Accordion Title Header */}
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full text-left px-8 py-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-[16px] font-bold text-slate-800 tracking-tight">
                    {item.question}
                  </span>
                  <span className="text-gray-500 shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-700" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </span>
                </button>

                {/* Accordion Inside Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8 pt-0 text-[14px] text-gray-500 leading-relaxed">
                        
                        {/* 1. FAQ-এর উপরের বিবরণ টেক্সট */}
                        <p className="mb-4 text-gray-500 font-normal leading-relaxed">
                          {item.answerUpper}
                        </p>

                        {/* 2. বুলেটেড লিস্ট টেক্সট (যদি থাকে) */}
                        {item.points && (
                          <ul className="space-y-2.5 mt-4">
                            {item.points.map((pt, idx) => (
                              <li key={idx} className="flex items-center gap-2.5 text-gray-600 font-normal">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 shrink-0" />
                                <span>
                                  {pt.startsWith("Create, assign") ? (
                                    <>
                                      <strong className="text-slate-900 font-semibold">Create, assign</strong> & update tasks on the go
                                    </>
                                  ) : pt.includes("notifications") ? (
                                    <>
                                      Real-time <strong className="text-slate-900 font-semibold">notifications</strong> & sync
                                    </>
                                  ) : (
                                    pt
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
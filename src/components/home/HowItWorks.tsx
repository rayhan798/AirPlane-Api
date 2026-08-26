"use client";

import React from "react";
import { motion } from "framer-motion";
import { MousePointerClick } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      title: "Create free account",
      description:
        "Elevate your efficiency and streamline your workflow by downloading our to innovative app.",
    },
    {
      title: "Invite team members",
      description:
        "Elevate your efficiency and streamline your workflow by downloading our to innovative app.",
    },
    {
      title: "Instantly improve workflow",
      description:
        "Elevate your efficiency and streamline your workflow by downloading our to innovative app.",
    },
    {
      title: "Track progress",
      description:
        "Elevate your efficiency and streamline your workflow by downloading our to innovative app.",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
            Start improving productivity with just 4 steps
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-500 font-normal leading-relaxed">
            Transform your team's potential into performance. Witness the real results that our tool brings to the table, amplifying collaboration and productivity saas impactful.
          </p>
        </motion.div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full mb-14">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group p-6 rounded-2xl border border-transparent hover:border-blue-100 hover:bg-blue-50/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col items-start text-left cursor-pointer"
            >
              {/* Icon Box with Blue Hover State */}
              <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100/80 flex items-center justify-center mb-5 text-gray-700 shadow-sm group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 group-hover:shadow-md transition-all duration-300">
                <MousePointerClick className="w-5 h-5 transition-colors duration-300" />
              </div>

              {/* Step Title with Blue Hover Accent */}
              <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-xs md:text-sm text-gray-500 leading-relaxed font-normal group-hover:text-slate-600 transition-colors duration-300">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <button className="bg-[#6355ff] hover:bg-[#5243f0] text-white font-medium text-xs md:text-sm px-6 py-3 rounded-full shadow-md transition-all active:scale-95">
            See all process
          </button>
        </motion.div>
      </div>
    </section>
  );
}
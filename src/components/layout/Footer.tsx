"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, Facebook, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#f6f6f9] text-slate-800 font-sans pt-16 pb-8 overflow-hidden select-none">
      
      {/* 3D Floor Perspective Grid Effect */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-40 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 24px",
          transform: "perspective(300px) rotateX(60deg)",
          transformOrigin: "bottom center"
        }}
      />

      <div className="max-w-[1240px] w-full mx-auto px-6 md:px-12 relative z-1">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16">
          
          {/* Brand & Contact Info Column */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 mb-5 w-fit">
              <div className="w-7 h-7 bg-[#5c46ff] rounded-full flex items-center justify-center text-white">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                toxci
              </span>
            </Link>

            {/* Subtitle */}
            <p className="text-[14px] text-gray-600 leading-relaxed max-w-[260px] mb-6">
              Bring your website idea to life by guided SaaS assistance
            </p>

            {/* Contact Details */}
            <div className="space-y-3 text-[14px] text-gray-700 font-medium">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-gray-200/70 flex items-center justify-center text-gray-600">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>+880 1800 000000</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-gray-200/70 flex items-center justify-center text-gray-600">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>support@toxci.com</span>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-[16px] font-bold text-slate-900 mb-5">Product</h4>
            <ul className="space-y-3 text-[14px] text-gray-600 font-normal">
              <li><Link href="/analytics" className="hover:text-slate-900 transition-colors">Analytics</Link></li>
              <li><Link href="/integrations" className="hover:text-slate-900 transition-colors">Integrations</Link></li>
              <li><Link href="/automation" className="hover:text-slate-900 transition-colors">Automation</Link></li>
              <li><Link href="/pricing" className="hover:text-slate-900 transition-colors">Pricing plans</Link></li>
              <li><Link href="/docs" className="hover:text-slate-900 transition-colors">Documentations</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 lg:col-start-9">
            <h4 className="text-[16px] font-bold text-slate-900 mb-5">Company</h4>
            <ul className="space-y-3 text-[14px] text-gray-600 font-normal">
              <li><Link href="/blog" className="hover:text-slate-900 transition-colors">Blog</Link></li>
              <li><Link href="/guides" className="hover:text-slate-900 transition-colors">Guides</Link></li>
              <li><Link href="/faq" className="hover:text-slate-900 transition-colors">Faq&apos;s</Link></li>
              <li><Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Resource Links */}
          <div className="lg:col-span-2 lg:col-start-11">
            <h4 className="text-[16px] font-bold text-slate-900 mb-5">Resource</h4>
            <ul className="space-y-3 text-[14px] text-gray-600 font-normal">
              <li><Link href="/docs" className="hover:text-slate-900 transition-colors">Getting Started</Link></li>
              <li><Link href="/guides" className="hover:text-slate-900 transition-colors">Tutorials</Link></li>
              <li><Link href="/faq" className="hover:text-slate-900 transition-colors">Help Center</Link></li>
              <li><Link href="/demo" className="hover:text-slate-900 transition-colors">Get Demo</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar Section */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200/50">
          <p className="text-[13px] text-gray-500 font-normal">
            Full Copyright & Design By <span className="font-semibold text-gray-700">@RAYHAN</span> - 2026
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            <Link href="https://facebook.com" target="_blank" className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-gray-700 hover:bg-[#5c46ff] hover:text-white transition-all">
              <Facebook className="w-4 h-4" />
            </Link>
            <Link href="https://twitter.com" target="_blank" className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-gray-700 hover:bg-[#5c46ff] hover:text-white transition-all font-bold text-xs">
              v
            </Link>
            <Link href="https://twitter.com" target="_blank" className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-gray-700 hover:bg-[#5c46ff] hover:text-white transition-all">
              <Twitter className="w-4 h-4" />
            </Link>
            <Link href="https://linkedin.com" target="_blank" className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-gray-700 hover:bg-[#5c46ff] hover:text-white transition-all">
              <Linkedin className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
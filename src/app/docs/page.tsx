import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, Terminal, Cpu, Shield, ArrowRight, Layers, FileCode } from "lucide-react";

export default function DocsPage() {
  const docSections = [
    {
      icon: <Terminal className="h-6 w-6 text-[#5f3df0]" />,
      title: "Getting Started",
      desc: "Learn the core concepts, fast setup process, and how to run your project locally in minutes.",
      link: "#"
    },
    {
      icon: <Layers className="h-6 w-6 text-[#5f3df0]" />,
      title: "Architecture & Routing",
      desc: "Understand the folder structure, Next.js App Router conventions, and modular backend design.",
      link: "#"
    },
    {
      icon: <Cpu className="h-6 w-6 text-[#5f3df0]" />,
      title: "API & Database",
      desc: "Explore Prisma ORM integrations, database schemas, migration steps, and endpoint management.",
      link: "#"
    },
    {
      icon: <Shield className="h-6 w-6 text-[#5f3df0]" />,
      title: "Authentication & Security",
      desc: "Implement secure user sessions, token verification, role-based access control, and route protection.",
      link: "#"
    },
    {
      icon: <FileCode className="h-6 w-6 text-[#5f3df0]" />,
      title: "UI Components & Styling",
      desc: "Customize Tailwind CSS, build responsive layouts, and use pre-styled interactive components.",
      link: "#"
    },
    {
      icon: <BookOpen className="h-6 w-6 text-[#5f3df0]" />,
      title: "Deployment & Hosting",
      desc: "Step-by-step guides for deploying your full-stack application smoothly to production platforms like Vercel.",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <BookOpen className="h-3.5 w-3.5" /> Documentation
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
            Guides & Technical Docs
          </h1>
          <p className="text-slate-500 text-base md:text-lg">
            Everything you need to know about setting up, developing, scaling, and deploying applications with toxci.
          </p>
        </div>

        {/* Quick Start Banner */}
        <div className="bg-[#0d0f17] text-white p-8 md:p-10 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-semibold text-[#5f3df0] uppercase tracking-wider">Quick Start</span>
            <h2 className="text-2xl font-bold">Ready to build your first project?</h2>
            <p className="text-slate-400 text-sm max-w-lg">Follow our step-by-step quick start guide to initialize your repository and configure your environment variables.</p>
          </div>
          <div>
            <Button asChild className="rounded-full bg-[#5f3df0] hover:bg-[#4f31d0] text-white px-6">
              <Link href="#">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>

        {/* Documentation Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {docSections.map((section, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-[32px] border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-6 hover:border-[#5f3df0] transition-all group"
            >
              <div className="space-y-4">
                <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                  {section.icon}
                </div>
                <h3 className="font-bold text-slate-950 text-xl group-hover:text-[#5f3df0] transition-colors">
                  {section.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {section.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Link href={section.link} className="text-sm font-semibold text-[#5f3df0] flex items-center gap-1 group-hover:underline">
                  Explore guide <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
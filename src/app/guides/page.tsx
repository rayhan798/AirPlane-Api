import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Compass, BookOpenCheck, CheckCircle2, ArrowRight, Video, Code2 } from "lucide-react";

export default function GuidesPage() {
  const guideCategories = [
    {
      icon: <Code2 className="h-6 w-6 text-[#5f3df0]" />,
      title: "Full-Stack Development Walkthrough",
      level: "Intermediate",
      time: "15 min read",
      desc: "Learn how to hook up your Next.js frontend with Prisma ORM and PostgreSQL databases efficiently.",
      link: "#"
    },
    {
      icon: <BookOpenCheck className="h-6 w-6 text-[#5f3df0]" />,
      title: "State Management & React Hooks",
      level: "Beginner",
      time: "10 min read",
      desc: "Master client-side state handling, custom hooks, and seamless UI responsiveness without third-party bloat.",
      link: "#"
    },
    {
      icon: <Video className="h-6 w-6 text-[#5f3df0]" />,
      title: "Deploying Production Apps to Vercel",
      level: "All Levels",
      time: "8 min watch",
      desc: "Step-by-step video and textual guide on configuring environment variables, build scripts, and custom domains.",
      link: "#"
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-[#5f3df0]" />,
      title: "Tailwind CSS & Shadcn Component Styling",
      level: "Beginner",
      time: "12 min read",
      desc: "Discover quick styling techniques, custom color palettes, and accessible component structuring.",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Compass className="h-3.5 w-3.5" /> Guides & Tutorials
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
            Step-by-Step Learning Hub
          </h1>
          <p className="text-slate-500 text-base md:text-lg">
            Practical tutorials, deep-dive architectural breakdowns, and hands-on walkthroughs to accelerate your development workflow.
          </p>
        </div>

        {/* Featured Guide Banner */}
        <div className="bg-white border border-slate-200/80 rounded-[32px] p-8 md:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="bg-indigo-50 text-[#5f3df0] text-xs px-3 py-1 rounded-full font-medium">
              Featured Guide
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-950">
              Building Multi-Vendor Platform Architecture from Scratch
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              A complete end-to-end walkthrough covering customer workflows, provider dashboards, secure checkout logic, and role-based access control.
            </p>
          </div>
          <div>
            <Button asChild className="rounded-full bg-[#0d0f17] hover:bg-black text-white px-8 py-6 h-auto font-medium">
              <Link href="#">Read Guide <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guideCategories.map((guide, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-[32px] border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-6 hover:border-[#5f3df0] transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                    {guide.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-full font-medium">
                      {guide.level}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {guide.time}
                    </span>
                  </div>
                </div>

                <h3 className="font-bold text-slate-950 text-xl group-hover:text-[#5f3df0] transition-colors leading-snug">
                  {guide.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed">
                  {guide.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Link href={guide.link} className="text-sm font-semibold text-[#5f3df0] flex items-center gap-1 group-hover:underline">
                  Start tutorial <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
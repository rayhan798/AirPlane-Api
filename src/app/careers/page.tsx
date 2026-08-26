import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Briefcase, ArrowRight, Sparkles } from "lucide-react";

export default function CareersPage() {
  const jobs = [
    { title: "Senior Full Stack Engineer", type: "Full-time", location: "Remote / Chattogram" },
    { title: "UI/UX Product Designer", type: "Full-time", location: "Remote" },
    { title: "Backend Systems Architect", type: "Full-time", location: "Hybrid" },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Join Our Team
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Build the future with toxci
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
            We are always looking for passionate, talented individuals to help us redefine digital software.
          </p>
        </div>

        <div className="space-y-4">
          {jobs.map((job, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-[#5f3df0] transition-all">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 text-lg">{job.title}</h3>
                  <span className="bg-indigo-50 text-[#5f3df0] text-xs px-2.5 py-0.5 rounded-full font-medium">{job.type}</span>
                </div>
                <p className="text-gray-500 text-sm">{job.location}</p>
              </div>
              <Button className="bg-[#0d0f17] hover:bg-black text-white rounded-full px-6 text-xs h-10">
                Apply Now
              </Button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
import Link from "next/link";
import { BookOpen, FileText, Compass } from "lucide-react";

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            Knowledge Hub
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Resources & Documentation
          </h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Everything you need to master toxci, from technical docs to insightful articles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/blog" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">Blog</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Latest product updates, company news, and engineering insights.</p>
          </Link>

          <Link href="/docs" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">Documentation</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Comprehensive guides and API references for developers.</p>
          </Link>

          <Link href="/guides" className="bg-white p-8 rounded-[32px] border border-gray-200/80 shadow-sm space-y-4 hover:border-[#5f3df0] transition-all block group">
            <div className="h-12 w-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5f3df0]">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#5f3df0] transition-colors">Guides</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Step-by-step tutorials to get up and running quickly.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
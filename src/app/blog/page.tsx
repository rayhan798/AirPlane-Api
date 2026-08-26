import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, Calendar, Clock, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const posts = [
    {
      title: "Building Scalable Backend Architectures with Next.js & Prisma",
      excerpt: "Explore best practices for designing robust database models, modular folder structures, and optimized queries for high-performance apps.",
      date: "May 24, 2026",
      readTime: "5 min read",
      category: "Engineering",
      slug: "#"
    },
    {
      title: "The Future of Web Development: Trends to Watch in 2026",
      excerpt: "A deep dive into upcoming web technologies, server components optimization, and modern UI/UX design patterns.",
      date: "May 18, 2026",
      readTime: "4 min read",
      category: "Trends",
      slug: "#"
    },
    {
      title: "Mastering Tailwind CSS & Framer Motion for Slick UI",
      excerpt: "Learn how to build engaging user interfaces with smooth transitions, responsive grids, and micro-interactions.",
      date: "May 10, 2026",
      readTime: "6 min read",
      category: "Design",
      slug: "#"
    },
    {
      title: "Securing Modern Web Apps: Authentication & Token Best Practices",
      excerpt: "Understand how to implement secure token management, protect API endpoints, and prevent common vulnerabilities.",
      date: "April 28, 2026",
      readTime: "7 min read",
      category: "Security",
      slug: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <FileText className="h-3.5 w-3.5" /> Our Blog
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
            Insights & Engineering Articles
          </h1>
          <p className="text-slate-500 text-base md:text-lg">
            Latest thoughts, product updates, technical guides, and industry insights from our development team.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-[32px] border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-6 hover:border-[#5f3df0] transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="bg-indigo-50 text-[#5f3df0] text-xs px-3 py-1 rounded-full font-medium">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
                  </div>
                </div>

                <h3 className="font-bold text-slate-950 text-xl group-hover:text-[#5f3df0] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link href={post.slug} className="text-sm font-semibold text-[#5f3df0] flex items-center gap-1 group-hover:underline">
                  Read Article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
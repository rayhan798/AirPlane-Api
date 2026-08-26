import { BarChart3, TrendingUp, Users, Activity, ArrowUpRight, DollarSign, Globe, Smartphone } from "lucide-react";

export default function AnalyticsPage() {
  const stats = [
    { title: "Total Revenue", value: "$48,250.80", change: "+12.5%", isPositive: true, icon: <DollarSign className="h-5 w-5 text-[#5f3df0]" /> },
    { title: "Active Users", value: "12,840", change: "+18.2%", isPositive: true, icon: <Users className="h-5 w-5 text-[#5f3df0]" /> },
    { title: "Page Views", value: "142,309", change: "+6.4%", isPositive: true, icon: <Activity className="h-5 w-5 text-[#5f3df0]" /> },
    { title: "Conversion Rate", value: "3.42%", change: "-0.8%", isPositive: false, icon: <TrendingUp className="h-5 w-5 text-[#5f3df0]" /> },
  ];

  const topPages = [
    { path: "/company", views: "45,210", share: "32%" },
    { path: "/docs/getting-started", views: "28,940", share: "20%" },
    { path: "/blog/nextjs-prisma", views: "19,530", share: "14%" },
    { path: "/pricing", views: "12,100", share: "8%" },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
              <BarChart3 className="h-3.5 w-3.5" /> Platform Analytics
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
              Performance & Traffic Insights
            </h1>
          </div>
          <div className="bg-white border border-slate-200/80 px-4 py-2 rounded-2xl text-xs font-semibold text-slate-600 shadow-sm self-start md:self-auto">
            Last 30 Days (Real-time sync)
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{stat.title}</span>
                <div className="h-10 w-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                  {stat.icon}
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-bold text-slate-950">{stat.value}</h3>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${stat.isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Traffic Overview Card */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-200/80 shadow-sm lg:col-span-2 space-y-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-950 text-xl">Visitor Overview</h3>
                <p className="text-xs text-slate-400">Unique visitors tracking over the past month</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#5f3df0]"></span>
                <span className="text-xs text-slate-600 font-medium">Active Traffic</span>
              </div>
            </div>

            {/* Visual Simulated Bar Chart */}
            <div className="h-56 flex items-end justify-between gap-2 pt-8 pb-2 border-b border-slate-100">
              {[40, 65, 35, 80, 55, 90, 75, 60, 85, 95, 70, 88].map((height, i) => (
                <div key={i} className="w-full bg-indigo-50 rounded-t-xl relative group h-full flex items-end">
                  <div 
                    style={{ height: `${height}%` }} 
                    className="w-full bg-[#5f3df0] rounded-t-xl transition-all duration-500 group-hover:bg-[#4f31d0]"
                  ></div>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </div>

          {/* Top Performance Pages */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-200/80 shadow-sm space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-slate-950 text-xl">Top Pages</h3>
              <p className="text-xs text-slate-400">Most visited URLs on your platform</p>
            </div>

            <div className="space-y-4">
              {topPages.map((page, idx) => (
                <div key={idx} className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-slate-900">{page.path}</p>
                    <p className="text-[11px] text-slate-400">{page.views} views</p>
                  </div>
                  <span className="text-xs font-semibold bg-indigo-50 text-[#5f3df0] px-2.5 py-1 rounded-full">
                    {page.share}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="bg-[#0d0f17] text-white p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-[#5f3df0]" />
                  <span className="text-xs font-medium">Global CDN Status</span>
                </div>
                <span className="text-xs font-bold text-emerald-400">Operational</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
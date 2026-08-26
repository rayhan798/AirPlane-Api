import { Users, Sparkles } from "lucide-react";

export default function TeamPage() {
  const team = [
    { name: "Rayhan", role: "Founder & Lead Developer", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80" },
    { name: "Sarah Ahmed", role: "Head of Product", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80" },
    { name: "Tanvir Hossain", role: "Senior Backend Engineer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80" },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-6 md:px-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-[#5f3df0] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
            <Users className="h-3.5 w-3.5" /> Leadership
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Meet the minds behind toxci
          </h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            A dedicated group of engineers, designers, and innovators building robust digital infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white p-6 rounded-[32px] border border-gray-200/80 shadow-sm text-center space-y-4">
              <div className="relative h-32 w-32 mx-auto rounded-full overflow-hidden border-2 border-indigo-100 shadow-inner">
                <img src={member.image} alt={member.name} className="object-cover h-full w-full" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 text-xl">{member.name}</h3>
                <p className="text-[#5f3df0] text-sm font-medium">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
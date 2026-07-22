import React from "react";
import { Users, Stethoscope, Clock, ShieldCheck, Activity } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Cognitive Screenings",
      subtext: "Completed across patient & caregiver networks",
      color: "from-blue-600 to-cyan-500",
    },
    {
      icon: Stethoscope,
      value: "500+",
      label: "Certified Specialists",
      subtext: "Neurologists & geriatric doctors onboarded",
      color: "from-cyan-600 to-emerald-500",
    },
    {
      icon: Clock,
      value: "< 15 Mins",
      label: "Average Screening Time",
      subtext: "Comprehensive 5-domain test suite duration",
      color: "from-purple-600 to-blue-500",
    },
    {
      icon: ShieldCheck,
      value: "98.4%",
      label: "Doctor Support Score",
      subtext: "Physician satisfaction with standardized reports",
      color: "from-emerald-600 to-teal-500",
    },
  ];

  return (
    <section id="stats" className="py-16 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center sm:text-left">
          {stats.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-slate-800/60 backdrop-blur-md p-6 rounded-3xl border border-slate-700/60 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4 mx-auto sm:mx-0 group-hover:scale-110 transition-transform">
                  <IconComp className="w-6 h-6 text-cyan-400" />
                </div>
                <div className={`text-3xl sm:text-4xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-slate-100 mb-1">
                  {stat.label}
                </div>
                <p className="text-xs text-slate-400">
                  {stat.subtext}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

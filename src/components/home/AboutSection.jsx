import React from "react";
import { ShieldAlert, FileText, Stethoscope, LineChart, Award, HeartPulse } from "lucide-react";
import Badge from "../common/Badge";

export default function AboutSection() {
  const processSteps = [
    {
      step: "01",
      icon: FileText,
      title: "Complete Interactive Screening",
      description: "Perform 5 clinically inspired assessments evaluating memory recall, orientation, attention, language, and problem-solving skills.",
    },
    {
      step: "02",
      icon: LineChart,
      title: "Receive Instant Risk Staging",
      description: "Our system calculates domain scores and risk classification (Low, Moderate, High) with educational recommendations.",
    },
    {
      step: "03",
      icon: Stethoscope,
      title: "Connect with Neurologists",
      description: "Easily share your screening report with certified specialists and schedule in-person or telehealth consultations.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="blue">About CogniCheck</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Bridging Cognitive Assessment with Modern Healthcare
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            CogniCheck empowers individuals, families, and healthcare providers with accessible, science-informed screening tools to monitor cognitive vitality and streamline specialist interventions.
          </p>
        </div>

        {/* 3 Step Workflow Process */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 relative">
          {processSteps.map((item, idx) => {
            const StepIcon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-slate-50 dark:bg-slate-800/80 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform">
                    <StepIcon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black text-slate-300 dark:text-slate-700 font-mono">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Clinical Workflow Disclaimer & Ethics Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 via-cyan-600 to-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="grid lg:grid-cols-12 gap-6 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-sm">
                <ShieldAlert className="w-4 h-4 text-cyan-300" />
                Educational & Educational Workflow Notice
              </div>
              <h3 className="text-2xl font-bold">Important Clinical Information</h3>
              <p className="text-sm text-blue-100 leading-relaxed max-w-2xl">
                CogniCheck screening assessments are intended to support early awareness, baseline tracking, and patient-doctor discussions. Screening scores do not constitute a definitive medical diagnosis of Alzheimer's disease or dementia. Always consult a licensed neurologist or healthcare provider for diagnostic evaluations.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-center w-full max-w-xs">
                <Award className="w-8 h-8 text-cyan-300 mx-auto mb-2" />
                <div className="text-lg font-bold">HIPAA Compliant</div>
                <div className="text-xs text-blue-100">Secure MongoDB & Encrypted JWT Security</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

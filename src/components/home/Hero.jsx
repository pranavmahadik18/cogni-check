import React from "react";
import { Link } from "react-router-dom";
import { Brain, Calendar, Shield, Sparkles, Activity, CheckCircle, ArrowRight, Stethoscope } from "lucide-react";
import Button from "../common/Button";
import Badge from "../common/Badge";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-400/20 via-blue-500/20 to-purple-500/10 blur-3xl rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-300/20 blur-2xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2">
              <Badge variant="cyan" className="py-1 px-3.5 text-xs shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 animate-pulse" />
                <span>AI-Assisted Educational & Clinical Support System</span>
              </Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Early Cognitive Screening &{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-500 bg-clip-text text-transparent">
                Specialist Appointment Care
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              CogniCheck provides multi-domain cognitive assessments—memory, orientation, attention, language, and problem solving—paired with automated risk staging and instant specialist booking.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/screening/test" className="w-full sm:w-auto">
                <Button size="lg" icon={Brain} iconPosition="left" className="w-full sm:w-auto shadow-lg shadow-blue-500/25">
                  Start Cognitive Screening
                </Button>
              </Link>

              <Link to="/patient/register" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" icon={Stethoscope} iconPosition="left" className="w-full sm:w-auto">
                  Book Specialist Appointment
                </Button>
              </Link>
            </div>

            {/* Clinical Notice Disclaimer */}
            <div className="pt-2 flex items-start gap-2.5 max-w-xl mx-auto lg:mx-0 text-left bg-blue-50/80 dark:bg-slate-800/60 p-3 rounded-xl border border-blue-100 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300">
              <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-blue-800 dark:text-blue-300">Clinical Workflow Support:</strong> Designed for cognitive screening and educational tracking. Does not replace formal clinical diagnosis by a certified neurologist.
              </span>
            </div>

            {/* Quick Feature Checklist */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>5 Cognitive Test Domains</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Immediate Risk Classification</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Verified Neurologist Network</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Interactive Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Card glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl blur-lg opacity-30 dark:opacity-40 animate-pulse" />

              {/* Main Visual Container */}
              <div className="relative bg-white dark:bg-slate-800/95 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-2xl p-6 space-y-6">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300 flex items-center justify-center font-bold">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white">Live Screening Dashboard</h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Sample Assessment Report</p>
                    </div>
                  </div>
                  <Badge variant="emerald">Low Risk Score</Badge>
                </div>

                {/* Cognitive Domain Sample Progress Bars */}
                <div className="space-y-3.5">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                    <span>Screening Domain Evaluation</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">Score: 88/100</span>
                  </p>

                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400 mb-1">
                        <span>Memory & Recall</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">90%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full w-[90%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400 mb-1">
                        <span>Orientation & Spatial</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">85%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full w-[85%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400 mb-1">
                        <span>Problem Solving & Executive Function</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">92%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full w-[92%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Doctor Booking Callout */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-slate-700/50 dark:to-slate-800 border border-cyan-100 dark:border-slate-600 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
                      Dr.
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">Dr. Sarah Jenkins, MD</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-300">Cognitive Neurologist • Available Today</p>
                    </div>
                  </div>
                  <Link to="/patient/register" className="shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-cyan-300 hover:underline">
                      Book <ArrowRight className="w-3 h-3" />
                    </span>
                  </Link>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

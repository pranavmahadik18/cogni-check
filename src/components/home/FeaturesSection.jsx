import React from "react";
import { Brain, Clock, Compass, Target, Type, Lightbulb, Image, Calendar, FileCheck, ShieldCheck } from "lucide-react";
import Badge from "../common/Badge";

export default function FeaturesSection() {
  const features = [
    {
      icon: Clock,
      category: "Screening Module",
      title: "Memory & Recall Test",
      description: "Assesses short-term memory and delayed word recall using interactive timed prompt sequences.",
      badge: "cyan",
    },
    {
      icon: Compass,
      category: "Screening Module",
      title: "Orientation Assessment",
      description: "Evaluates spatial awareness, temporal orientation (date, season), and situational recognition.",
      badge: "blue",
    },
    {
      icon: Target,
      category: "Screening Module",
      title: "Attention & Concentration",
      description: "Tests working memory through serial subtraction, reverse spelling, and vigilance tracking tasks.",
      badge: "purple",
    },
    {
      icon: Type,
      category: "Screening Module",
      title: "Language & Fluency",
      description: "Measures semantic fluency, object naming accuracy, and sentence comprehension efficiency.",
      badge: "emerald",
    },
    {
      icon: Lightbulb,
      category: "Screening Module",
      title: "Problem Solving & Logic",
      description: "Calculates executive functioning through sequence reasoning and practical scenario decision-making.",
      badge: "amber",
    },
    {
      icon: Image,
      category: "Screening Module",
      title: "Visual Recognition & ADL",
      description: "Combines visual object identification with Daily Activity Assessment (ADL) independence scoring.",
      badge: "cyan",
    },
    {
      icon: Calendar,
      category: "Clinical Care",
      title: "Doctor Appointment System",
      description: "Book, update, or reschedule appointments with specialized neurologists based on real-time calendar availability.",
      badge: "emerald",
    },
    {
      icon: FileCheck,
      category: "Clinical Care",
      title: "PDF Reports & Risk Staging",
      description: "Generates clinical summary reports with domain score breakdowns ready for physician consultation.",
      badge: "blue",
    },
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan">Platform Capabilities</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Comprehensive Cognitive Testing & Appointment Suite
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Engineered with 6 key cognitive domain assessments and an integrated specialist scheduling engine.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <Badge variant={feat.badge}>{feat.category}</Badge>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center text-xs font-semibold text-blue-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore Feature</span>
                  <span className="ml-1">→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

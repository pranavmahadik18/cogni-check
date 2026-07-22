import React from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import Badge from "../common/Badge";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dr. Robert Vance, MD",
      role: "Chief of Neurology • Memory Care Center",
      quote: "CogniCheck's standardized 5-domain screening metrics save invaluable clinical time during patient intakes. The automated domain score reports allow us to focus immediately on target neurological diagnostics.",
      stars: 5,
      verified: "Neurology Specialist",
    },
    {
      name: "Linda Miller",
      role: "Family Caregiver",
      quote: "Being able to perform early cognitive screening at home with my elderly mother gave us clear insights before seeing her doctor. Booking an appointment directly through the platform was seamless.",
      stars: 5,
      verified: "Verified Caregiver",
    },
    {
      name: "Dr. Ananya Sharma, MD",
      role: "Geriatric Specialist",
      quote: "The combination of cognitive domain evaluation with daily activity assessment (ADL) provides a holistic preliminary snapshot that standard short tests often miss.",
      stars: 5,
      verified: "Geriatrician",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="emerald">Medical & Caregiver Feedback</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Trusted by Doctors, Patients, and Families
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Hear how CogniCheck streamlines early cognitive evaluations and specialist care delivery.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className="bg-slate-50 dark:bg-slate-800/80 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-blue-200 dark:text-slate-700 absolute top-6 right-6 pointer-events-none group-hover:text-cyan-300 transition-colors" />

              <div>
                {/* Star Ratings */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {t.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t.role}
                  </p>
                </div>
                <Badge variant="cyan" className="text-[10px]">
                  <CheckCircle2 className="w-3 h-3 text-cyan-600" />
                  {t.verified}
                </Badge>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

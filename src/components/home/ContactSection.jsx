import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, CheckCircle } from "lucide-react";
import Button from "../common/Button";
import Badge from "../common/Badge";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "General Inquiry", message: "" });
    }, 4000);
  };

  const faqs = [
    {
      question: "Is CogniCheck screening a medical diagnosis for Alzheimer's disease?",
      answer: "No. CogniCheck is an educational and clinical workflow support tool designed to assess baseline cognitive domains (memory, attention, orientation, language, problem solving). Results help patients and doctors identify potential areas of concern and guide further professional neurological evaluations.",
    },
    {
      question: "How long does a cognitive screening test take?",
      answer: "A complete screening across all 5 cognitive test modules and daily living assessments takes approximately 10 to 15 minutes. Results and domain scores are generated immediately upon submission.",
    },
    {
      question: "Can I share my screening results with my doctor?",
      answer: "Yes! Once completed, screening reports can be downloaded as a PDF or directly linked to your appointment booking when consulting with an onboarded CogniCheck specialist.",
    },
    {
      question: "Is patient health data secure and confidential?",
      answer: "Absoluty. We implement end-to-end JWT security authentication, encrypted data storage in MongoDB, and strict access controls compliant with modern data protection standards.",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="blue">Get In Touch</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact Support & Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Have questions about screening modules, doctor appointments, or clinical partnerships? We're here to assist.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-12 gap-12">
          
          {/* Left Side: Interactive Contact Form */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-800/90 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-lg">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Our clinical support team responds within 24 business hours.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800 flex items-center gap-3 text-xs font-semibold animate-in fade-in">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Thank you! Your message has been received. Our team will contact you shortly.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Eleanor Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="eleanor@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Subject
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                >
                  <option>General Inquiry</option>
                  <option>Screening Test Assistance</option>
                  <option>Doctor Portal & Appointments</option>
                  <option>Technical Support</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can we assist you today?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all resize-none"
                />
              </div>

              <Button type="submit" icon={Send} className="w-full">
                Submit Inquiry
              </Button>
            </form>
          </div>

          {/* Right Side: FAQ Accordion & Contact Info Cards */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Quick Contact Directives */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 text-center">
                <Mail className="w-6 h-6 text-blue-600 dark:text-cyan-400 mx-auto mb-2" />
                <div className="text-xs font-bold text-slate-800 dark:text-white">Email Us</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">support@cognicheck.org</div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 text-center">
                <Phone className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
                <div className="text-xs font-bold text-slate-800 dark:text-white">Helpline</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">+1 (800) 555-COGN</div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 text-center">
                <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
                <div className="text-xs font-bold text-slate-800 dark:text-white">Headquarters</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Medical Park, Suite 400</div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700/80 shadow-md space-y-3">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100 dark:border-slate-700">
                <HelpCircle className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h3>
              </div>

              {faqs.map((faq, idx) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left p-4 bg-slate-50/50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50 flex justify-between items-center transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                  </button>

                  {openFaq === idx && (
                    <div className="p-4 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-700/60 leading-relaxed animate-in fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

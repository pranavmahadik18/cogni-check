import React from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function ScreeningResult() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-16 max-w-7xl mx-auto px-4 w-full">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Screening Result Report</h1>
        <p className="text-slate-600 dark:text-slate-300">Detailed breakdown of score calculations and risk classification staging.</p>
      </main>
      <Footer />
    </div>
  );
}

import React from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-16 max-w-7xl mx-auto px-4 w-full">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Admin Dashboard</h1>
        <p className="text-slate-600 dark:text-slate-300">System overview, user role management, and screening statistics.</p>
      </main>
      <Footer />
    </div>
  );
}

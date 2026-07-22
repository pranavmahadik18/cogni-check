import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Brain, Calendar, Clock, Stethoscope, FileText, ArrowRight, User, PlusCircle, CheckCircle2, ShieldAlert, Award, Activity } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import { useAuth } from "../../context/AuthContext";

export default function PatientDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data for Patient Dashboard
  const mockScreenings = [
    {
      id: "SCR-9012",
      date: "2026-07-20",
      totalScore: 88,
      maxScore: 100,
      riskLevel: "Low Risk",
      badgeVariant: "emerald",
      domains: { memory: "90%", orientation: "85%", attention: "88%", language: "92%", problemSolving: "85%" },
    },
    {
      id: "SCR-8841",
      date: "2026-06-12",
      totalScore: 82,
      maxScore: 100,
      riskLevel: "Low Risk",
      badgeVariant: "emerald",
      domains: { memory: "82%", orientation: "80%", attention: "85%", language: "88%", problemSolving: "80%" },
    },
  ];

  const mockAppointments = [
    {
      id: "APT-4401",
      doctorName: "Dr. Sarah Jenkins, MD",
      specialty: "Cognitive Neurologist",
      date: "2026-07-25",
      time: "10:30 AM",
      type: "In-Person Consultation",
      status: "CONFIRMED",
    },
    {
      id: "APT-3920",
      doctorName: "Dr. Robert Vance, MD",
      specialty: "Geriatric Medicine",
      date: "2026-05-18",
      time: "02:00 PM",
      type: "Follow-up Telehealth",
      status: "COMPLETED",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Top Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-700 via-cyan-600 to-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-sm mb-3">
                  <User className="w-3.5 h-3.5" />
                  Patient Dashboard Portal
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Welcome back, {user?.fullName || "Patient"}!
                </h1>
                <p className="text-sm text-blue-100 mt-2 max-w-2xl">
                  Monitor your cognitive screening domain scores, review baseline reports, and coordinate upcoming specialist appointments.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link to="/screening/test">
                  <Button size="md" icon={Brain} iconPosition="left" className="bg-white text-blue-800 hover:bg-blue-50 shadow-md">
                    Start Screening
                  </Button>
                </Link>
                <Link to="/appointment/book">
                  <Button size="md" variant="secondary" icon={Calendar} iconPosition="left">
                    Book Doctor
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Metric Overview Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">Last Screening Score</p>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">88 <span className="text-xs font-normal text-slate-400">/ 100</span></div>
                <Badge variant="emerald" className="mt-2 text-[10px]">Low Risk Category</Badge>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                <Activity className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">Upcoming Appointment</p>
                <div className="text-sm font-bold text-slate-900 dark:text-white">July 25, 2026</div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">10:30 AM • Dr. Jenkins</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">Specialist Physician</p>
                <div className="text-sm font-bold text-slate-900 dark:text-white">Dr. Sarah Jenkins</div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Neurology Specialist</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Stethoscope className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">Total Screenings</p>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">2 Completed</div>
                <p className="text-[11px] text-emerald-600 font-semibold mt-1">Stable Baseline</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === "overview"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Dashboard Overview
            </button>
            <button
              onClick={() => setActiveTab("screenings")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === "screenings"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Screening History
            </button>
            <button
              onClick={() => setActiveTab("appointments")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === "appointments"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Appointments
            </button>
          </div>

          {/* Tab Content 1: Overview */}
          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-12 gap-8">
              
              {/* Screening History Summary Card */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent Cognitive Screening</h3>
                  </div>
                  <Link to="/screening/test" className="text-xs font-bold text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1">
                    New Test <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                {mockScreenings.map((scr) => (
                  <div key={scr.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-700 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-mono font-bold text-slate-500">{scr.id}</span>
                        <span className="text-xs text-slate-400 ml-2">({scr.date})</span>
                      </div>
                      <Badge variant={scr.badgeVariant}>{scr.riskLevel}</Badge>
                    </div>

                    <div className="grid grid-cols-5 gap-2 text-center text-[11px]">
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                        <div className="text-slate-400 text-[10px]">Memory</div>
                        <div className="font-bold text-blue-600 dark:text-cyan-400">{scr.domains.memory}</div>
                      </div>
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                        <div className="text-slate-400 text-[10px]">Orientation</div>
                        <div className="font-bold text-blue-600 dark:text-cyan-400">{scr.domains.orientation}</div>
                      </div>
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                        <div className="text-slate-400 text-[10px]">Attention</div>
                        <div className="font-bold text-blue-600 dark:text-cyan-400">{scr.domains.attention}</div>
                      </div>
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                        <div className="text-slate-400 text-[10px]">Language</div>
                        <div className="font-bold text-blue-600 dark:text-cyan-400">{scr.domains.language}</div>
                      </div>
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                        <div className="text-slate-400 text-[10px]">Problem Solv.</div>
                        <div className="font-bold text-blue-600 dark:text-cyan-400">{scr.domains.problemSolving}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Upcoming Appointments Summary Card */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Doctor Appointments</h3>
                  </div>
                  <Link to="/appointment/book" className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1">
                    Book <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                {mockAppointments.map((apt) => (
                  <div key={apt.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-700 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{apt.doctorName}</span>
                      <Badge variant={apt.status === "CONFIRMED" ? "cyan" : "emerald"}>{apt.status}</Badge>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{apt.specialty}</p>
                    <div className="flex items-center gap-4 text-xs font-medium text-slate-700 dark:text-slate-300 pt-1">
                      <span>📅 {apt.date}</span>
                      <span>⏰ {apt.time}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* Tab Content 2: Screening History */}
          {activeTab === "screenings" && (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Complete Screening History</h3>
              <div className="space-y-4">
                {mockScreenings.map((scr) => (
                  <div key={scr.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{scr.id}</span>
                        <Badge variant={scr.badgeVariant}>{scr.riskLevel}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Completed on {scr.date} • Total Score: {scr.totalScore} / 100</p>
                    </div>
                    <Link to="/screening/result">
                      <Button size="sm" variant="secondary">View Full Report</Button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab Content 3: Appointments */}
          {activeTab === "appointments" && (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Appointment Schedule</h3>
                <Link to="/appointment/book">
                  <Button size="sm" icon={PlusCircle}>Book New Appointment</Button>
                </Link>
              </div>

              <div className="space-y-4">
                {mockAppointments.map((apt) => (
                  <div key={apt.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{apt.doctorName}</span>
                        <Badge variant="cyan">{apt.status}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{apt.specialty} • {apt.type}</p>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1">Date: {apt.date} at {apt.time}</p>
                    </div>
                    <Button size="sm" variant="outline">Manage Slot</Button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Stethoscope, Users, FileText, Calendar, Clock, CheckCircle, Search, Filter, Eye, AlertTriangle, ArrowRight, Award } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import { useAuth } from "../../context/AuthContext";

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);

  // Mock patient data for Doctor Dashboard
  const mockPatients = [
    {
      id: "PAT-801",
      name: "Margaret Evans",
      age: 64,
      gender: "Female",
      phone: "+1 (555) 234-5678",
      lastScreeningDate: "2026-07-20",
      totalScore: 88,
      riskLevel: "Low Risk",
      badgeVariant: "emerald",
      appointmentStatus: "Scheduled Jul 25",
    },
    {
      id: "PAT-802",
      name: "Arthur Pendelton",
      age: 72,
      gender: "Male",
      phone: "+1 (555) 345-6789",
      lastScreeningDate: "2026-07-18",
      totalScore: 68,
      riskLevel: "Moderate Risk",
      badgeVariant: "amber",
      appointmentStatus: "Scheduled Jul 24",
    },
    {
      id: "PAT-803",
      name: "Eleanor Vance",
      age: 78,
      gender: "Female",
      phone: "+1 (555) 456-7890",
      lastScreeningDate: "2026-07-15",
      totalScore: 54,
      riskLevel: "High Risk - Follow-up",
      badgeVariant: "purple",
      appointmentStatus: "Needs Schedule",
    },
  ];

  const filteredPatients = mockPatients.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Doctor Welcome Banner */}
          <div className="bg-gradient-to-r from-emerald-800 via-teal-700 to-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-sm mb-3">
                  <Stethoscope className="w-3.5 h-3.5" />
                  Specialist Physician Portal
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Welcome, {user?.fullName || "Dr. Sarah Jenkins"}
                </h1>
                <p className="text-sm text-emerald-100 mt-2 max-w-2xl">
                  Specialization: {user?.specialization || "Cognitive Neurology"} • Hospital: {user?.hospitalAffiliation || "Memorial Health Center"}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link to="/doctor/profile">
                  <Button size="md" variant="secondary" className="bg-white text-emerald-800 hover:bg-emerald-50">
                    Manage Schedule
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Metric Summary Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">Total Active Patients</p>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">24 Assigned</div>
                <p className="text-[11px] text-emerald-600 font-semibold mt-1">+3 this week</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">Pending Reports Review</p>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">5 New</div>
                <Badge variant="amber" className="mt-1 text-[10px]">Action Required</Badge>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">Today's Appointments</p>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">3 Scheduled</div>
                <p className="text-[11px] text-slate-500 mt-1">Next: 10:30 AM</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">High Risk Cases</p>
                <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">2 Critical</div>
                <p className="text-[11px] text-slate-500 mt-1">Specialist Follow-up</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === "overview"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/20"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                Patient Directory
              </button>
              <button
                onClick={() => setActiveTab("reports")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === "reports"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/20"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                Screening Reports
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                placeholder="Search patient name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Patient Directory Table */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="p-6 pb-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Assigned Patient Records</h3>
              <span className="text-xs text-slate-500">Showing {filteredPatients.length} patients</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/50 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-700">
                    <th className="py-3 px-6">Patient Info</th>
                    <th className="py-3 px-6">Demographics</th>
                    <th className="py-3 px-6">Last Screening Score</th>
                    <th className="py-3 px-6">Risk Category</th>
                    <th className="py-3 px-6">Appointment Status</th>
                    <th className="py-3 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-xs">
                  {filteredPatients.map((patient) => (
                    <tr key={patient.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/40 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-900 dark:text-white">{patient.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{patient.id}</div>
                      </td>
                      <td className="py-4 px-6 text-slate-600 dark:text-slate-300">
                        {patient.age} yrs • {patient.gender}
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-bold text-slate-900 dark:text-white">{patient.totalScore}</span> / 100
                        <div className="text-[10px] text-slate-400">{patient.lastScreeningDate}</div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge variant={patient.badgeVariant}>{patient.riskLevel}</Badge>
                      </td>
                      <td className="py-4 px-6 text-slate-700 dark:text-slate-300 font-medium">
                        {patient.appointmentStatus}
                      </td>
                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          onClick={() => setSelectedReport(patient)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-semibold hover:bg-emerald-100 transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Report
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Modal / Report Viewer overlay */}
          {selectedReport && (
            <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-800 max-w-2xl w-full rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Cognitive Screening Summary Report
                    </h3>
                    <p className="text-xs text-slate-500">Patient: {selectedReport.name} ({selectedReport.id})</p>
                  </div>
                  <Badge variant={selectedReport.badgeVariant}>{selectedReport.riskLevel}</Badge>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700 text-xs">
                    <div>
                      <span className="text-slate-400">Total Score:</span>
                      <div className="text-xl font-bold text-slate-900 dark:text-white">{selectedReport.totalScore} / 100</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Evaluation Date:</span>
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{selectedReport.lastScreeningDate}</div>
                    </div>
                  </div>

                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Cognitive Domain Score Breakdown
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span>Memory & Delayed Recall</span>
                      <span className="font-bold text-emerald-600">85% (Normal)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Orientation (Temporal / Spatial)</span>
                      <span className="font-bold text-emerald-600">80% (Normal)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Executive Function & Logic</span>
                      <span className="font-bold text-amber-600">65% (Mild Impairment)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end">
                  <Button onClick={() => setSelectedReport(null)} variant="secondary">
                    Close Report
                  </Button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

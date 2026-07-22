import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Brain, Mail, Lock, LogIn, AlertCircle, Sparkles, UserCheck } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import { useAuth } from "../../context/AuthContext";

export default function PatientLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginPatient } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/patient/dashboard";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await loginPatient({ email, password });
    setLoading(false);

    if (res.success) {
      navigate(from, { replace: true });
    } else {
      setError(res.message || "Invalid credentials. Please try again.");
    }
  };

  const handleFillDemo = () => {
    setEmail("patient.demo@cognicheck.org");
    setPassword("password123");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-16 flex items-center justify-center">
        <div className="w-full max-w-md px-4 sm:px-6">
          
          {/* Top Logo & Title */}
          <div className="text-center mb-8 space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
              <Brain className="w-7 h-7" />
            </div>
            <Badge variant="blue">Patient Portal</Badge>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Patient Sign In
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Welcome back! Please enter your details to access your dashboard.
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700 shadow-xl space-y-6">
            
            {error && (
              <div className="p-4 rounded-2xl bg-red-50 text-red-700 border border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800 flex items-center gap-3 text-xs font-semibold">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Quick Demo Auto-fill Banner */}
            <div className="p-3 rounded-2xl bg-cyan-50 dark:bg-slate-900 border border-cyan-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-cyan-800 dark:text-cyan-300 font-medium">
                <Sparkles className="w-4 h-4 text-cyan-600 shrink-0" />
                <span>Testing Portal? Use Demo Account</span>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="px-3 py-1 rounded-xl bg-cyan-600 text-white font-semibold text-[11px] hover:bg-cyan-700 transition-colors cursor-pointer"
              >
                Auto-Fill
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="patient@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  <span className="text-[11px] font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer">
                    Forgot password?
                  </span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <Button type="submit" disabled={loading} icon={LogIn} className="w-full py-3">
                {loading ? "Signing In..." : "Sign In to Dashboard"}
              </Button>
            </form>

            <div className="pt-2 text-center text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700">
              Don't have a patient account?{" "}
              <Link to="/patient/register" className="font-bold text-blue-600 dark:text-cyan-400 hover:underline">
                Register Now
              </Link>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

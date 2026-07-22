import React from "react";
import { Link } from "react-router-dom";
import { Brain, Heart, ShieldAlert, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 flex items-center justify-center text-white font-bold">
                <Brain className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                CogniCheck
              </span>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              CogniCheck is an educational and clinical workflow support system for early cognitive screening, risk tracking, and specialist doctor appointment scheduling.
            </p>

            <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-slate-400">
              <div className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-cyan-400" />
                <span>+1 (800) 555-COGN</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>info@cognicheck.org</span>
              </div>
            </div>
          </div>

          {/* Quick Links Col 1 */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Cognitive Screening
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/screening/test" className="hover:text-cyan-400 transition-colors">
                  Memory Recall Test
                </Link>
              </li>
              <li>
                <Link to="/screening/test" className="hover:text-cyan-400 transition-colors">
                  Orientation & Spatial Evaluation
                </Link>
              </li>
              <li>
                <Link to="/screening/test" className="hover:text-cyan-400 transition-colors">
                  Attention & Concentration Test
                </Link>
              </li>
              <li>
                <Link to="/screening/test" className="hover:text-cyan-400 transition-colors">
                  Language Fluency Assessment
                </Link>
              </li>
              <li>
                <Link to="/screening/test" className="hover:text-cyan-400 transition-colors">
                  Problem Solving & Logic Test
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Col 2 */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              User Portals
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/patient/login" className="hover:text-cyan-400 transition-colors">
                  Patient Login
                </Link>
              </li>
              <li>
                <Link to="/patient/register" className="hover:text-cyan-400 transition-colors">
                  Patient Registration
                </Link>
              </li>
              <li>
                <Link to="/doctor/login" className="hover:text-cyan-400 transition-colors">
                  Doctor Login
                </Link>
              </li>
              <li>
                <Link to="/doctor/register" className="hover:text-cyan-400 transition-colors">
                  Doctor Registration
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-cyan-400 transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Medical Notice Col */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Clinical Disclaimer
            </h4>
            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-[11px] text-slate-400 leading-relaxed space-y-2">
              <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Notice</span>
              </div>
              <p>
                CogniCheck provides screening and educational metrics for clinical support. It does not replace professional neurological diagnostic examination or clinical medical advice.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CogniCheck AI Healthcare System. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">HIPAA Compliance</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
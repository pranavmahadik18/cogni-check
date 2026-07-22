import React from "react";
import { Link } from "react-router-dom";
import { Brain, Home, ArrowLeft } from "lucide-react";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/60 dark:text-cyan-400 flex items-center justify-center mb-6 shadow-md">
        <Brain className="w-8 h-8" />
      </div>
      <h1 className="text-6xl font-extrabold text-slate-900 dark:text-white mb-2">404</h1>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Page Not Found</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mb-8">
        The requested healthcare portal or screening route could not be found. Please check the URL or return to the CogniCheck homepage.
      </p>
      <Link to="/">
        <Button icon={Home} iconPosition="left">
          Return to Home
        </Button>
      </Link>
    </div>
  );
}

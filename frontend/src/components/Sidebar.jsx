import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: "🏠" },
    { path: "/coding", label: "Coding Practice", icon: "💻" },
    { path: "/copilot", label: "Placement Copilot", icon: "🤖" },
    { path: "/mock", label: "Mock Interview", icon: "🎤" },
    { path: "/ats", label: "ATS Checker", icon: "📊" },
    { path: "/resume-analyzer", label: "Resume Analyzer", icon: "📄" },
    { path: "/resume-builder", label: "Resume Builder", icon: "📝" },
    { path: "/quiz", label: "Aptitude Quiz", icon: "🧠" },
    { path: "/contest", label: "Weekly Contest", icon: "🏆" },
    { path: "/contest-history", label: "Contest History", icon: "📜" },
    { path: "/leaderboard", label: "Leaderboard", icon: "🥇" },
    { path: "/jobs", label: "Jobs Recommendations", icon: "💼" },
    { path: "/github", label: "GitHub Analyzer", icon: "🐙" },
    { path: "/linkedin", label: "LinkedIn Optimizer", icon: "💼" },
    { path: "/profile", label: "Profile", icon: "👤" },
    { path: "/history", label: "Submission History", icon: "📚" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-4 text-slate-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 px-2 mb-8 mt-2">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-lg shadow-md shadow-indigo-500/20">
            🚀
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-400 to-blue-300 bg-clip-text text-transparent">
            PlacementPrep
          </span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "hover:bg-slate-800/80 text-slate-300 hover:text-white"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
        >
          <span>🚪</span>
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
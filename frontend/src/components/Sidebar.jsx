import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-800 p-4 text-white">
      <h2 className="text-2xl font-bold mb-6 text-center">
        🚀 Placement Prep
      </h2>

      <nav className="space-y-2">

        <Link
          to="/dashboard"
          className="block p-2 rounded hover:bg-slate-700"
        >
          🏠 Dashboard
        </Link>

        <Link
          to="/resume-analyzer"
          className="block p-2 rounded hover:bg-slate-700"
        >
          📄 Resume Analyzer
        </Link>

        <Link
          to="/resume-builder"
          className="block p-2 rounded hover:bg-slate-700"
        >
          📝 Resume Builder
        </Link>

        <Link
          to="/ats"
          className="block p-2 rounded hover:bg-slate-700"
        >
          📊 ATS Checker
        </Link>

        <Link
          to="/mock"
          className="block p-2 rounded hover:bg-slate-700"
        >
          🎤 Mock Interview
        </Link>

        <Link
          to="/copilot"
          className="block p-2 rounded hover:bg-slate-700"
        >
          🤖 Placement Copilot
        </Link>

        <Link
          to="/quiz"
          className="block p-2 rounded hover:bg-slate-700"
        >
          🧠 Aptitude Quiz
        </Link>

        <Link
          to="/coding"
          className="block p-2 rounded hover:bg-slate-700"
        >
          💻 Coding Practice
        </Link>

        <Link
          to="/contest"
          className="block p-2 rounded hover:bg-slate-700"
        >
          🏆 Weekly Contest
        </Link>

        <Link
          to="/contest-history"
          className="block p-2 rounded hover:bg-slate-700"
        >
          📜 Contest History
        </Link>

        <Link
          to="/leaderboard"
          className="block p-2 rounded hover:bg-slate-700"
        >
          🥇 Leaderboard
        </Link>

        <Link
          to="/jobs"
          className="block p-2 rounded hover:bg-slate-700"
        >
          💼 Jobs
        </Link>

        <Link
          to="/github"
          className="block p-2 rounded hover:bg-slate-700"
        >
          🐙 GitHub Analyzer
        </Link>
        
        <Link
          to="/profile"
          className="block p-2 rounded hover:bg-slate-700"
        >
          👤 Profile
        </Link>

        <Link
          to="/history"
          className="block p-2 rounded hover:bg-slate-700"
        >
          📚 Submission History
        </Link>

        

      </nav>
    </aside>
  );
}
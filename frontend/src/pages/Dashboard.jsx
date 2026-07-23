import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUserItem } from "../utils/userStorage";

export default function Dashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Student");

  const solved = getUserItem("solved", []);
  const xp = Number(getUserItem("xp", 0)) || 0;
  const quizzes = getUserItem("quiz_history", []);
  const mocks = getUserItem("mock_interviews", []);
  const atsScore = getUserItem("ats_score", null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.name) {
          setUserName(parsed.name.split(" ")[0]);
        }
      }
    } catch (e) {
      // Fallback
    }
  }, []);

  const stats = [
    { title: "Quizzes Taken", value: quizzes.length || 0, icon: "🧠", color: "bg-purple-600/20 text-purple-400 border-purple-500/30" },
    { title: "Coding Problems", value: solved.length || 0, icon: "💻", color: "bg-emerald-600/20 text-emerald-400 border-emerald-500/30" },
    { title: "Mock Interviews", value: mocks.length || 0, icon: "🎤", color: "bg-orange-600/20 text-orange-400 border-orange-500/30" },
    { title: "ATS Score", value: atsScore ? `${atsScore}%` : "Not Scanned", icon: "📊", color: "bg-blue-600/20 text-blue-400 border-blue-500/30" },
  ];

  const progressItems = [
    { topic: "DSA", percent: 72, color: "bg-indigo-500" },
    { topic: "Aptitude", percent: 65, color: "bg-blue-500" },
    { topic: "System Design", percent: 40, color: "bg-amber-500" },
    { topic: "Behavioral", percent: 60, color: "bg-teal-500" },
  ];

  const recommendations = [
    { title: "Practice Arrays", tag: "Easy", tagColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", icon: "💻", route: "/coding" },
    { title: "Aptitude Quiz", tag: "Medium", tagColor: "bg-amber-500/10 text-amber-400 border-amber-500/20", icon: "🧠", route: "/quiz" },
    { title: "System Design Basics", tag: "Users", tagColor: "bg-blue-500/10 text-blue-400 border-blue-500/20", icon: "🤖", route: "/copilot" },
    { title: "Behavioral Tips", tag: "Saved", tagColor: "bg-purple-500/10 text-purple-400 border-purple-500/20", icon: "🎤", route: "/mock" },
  ];

  return (
    <div className="space-y-8 text-slate-100 font-sans pb-10">
      
      {/* Top Header Row */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            Welcome back, {userName}! 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Let&apos;s continue your placement preparation journey.
          </p>
        </div>

        {/* User Profile Initial Badge */}
        <div 
          onClick={() => navigate("/profile")}
          className="w-11 h-11 rounded-full bg-indigo-600 border-2 border-indigo-400/50 flex items-center justify-center font-bold text-white shadow-lg cursor-pointer hover:scale-105 transition-transform"
        >
          {userName.charAt(0).toUpperCase()}
        </div>
      </div>

      {/* Top Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex items-center gap-4 shadow-xl hover:border-slate-700 transition-all duration-200"
          >
            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {stat.title}
              </span>
              <span className="text-2xl font-black text-white mt-0.5 block">
                {stat.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Middle Grid Section: Progress & Upcoming Mock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Progress Card (Spans 2 columns) */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Your Progress</h2>
            <span className="text-xs text-slate-400 font-medium bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              Overall 60%
            </span>
          </div>

          <div className="space-y-5">
            {progressItems.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-300">{item.topic}</span>
                  <span className="font-bold text-slate-400">{item.percent}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${item.color}`} 
                    style={{ width: `${item.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Mock Interview Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none"></div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                Upcoming Mock Interview
              </span>
              <span className="text-xl">📅</span>
            </div>

            <h3 className="text-xl font-bold text-white">Frontend Developer</h3>
            <span className="inline-block text-xs font-medium text-slate-400 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-md mt-2">
              Developer
            </span>

            <p className="text-sm text-slate-400 mt-4 flex items-center gap-2">
              <span>🕒</span>
              <span>Today, 6:00 PM</span>
            </p>
          </div>

          <button
            onClick={() => navigate("/mock")}
            className="mt-6 w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 transition-all duration-200 flex items-center justify-center gap-2 text-sm"
          >
            <span>Start Now</span>
            <span>→</span>
          </button>
        </div>

      </div>

      {/* Bottom Section: Recommended for you */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white">Recommended for you</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendations.map((rec, i) => (
            <div 
              key={i} 
              onClick={() => navigate(rec.route)}
              className="bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-1 shadow-lg group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                  {rec.icon}
                </div>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${rec.tagColor}`}>
                  {rec.tag}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-white text-base group-hover:text-indigo-400 transition-colors">
                  {rec.title}
                </h3>
                <span className="text-xs text-slate-400 mt-1 block">
                  Click to start →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
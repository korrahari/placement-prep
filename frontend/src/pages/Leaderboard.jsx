import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState("overall"); // 'overall' | 'coding' | 'quiz' | 'mock'
  const [loading, setLoading] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const solved = JSON.parse(localStorage.getItem("solved")) || [];
  const localXp = Number(localStorage.getItem("xp")) || 0;
  const streak = Number(localStorage.getItem("streak")) || 0;

  const currentUserName = (() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) {
        const u = JSON.parse(stored);
        return u.name || "Hari Korra";
      }
    } catch (e) {}
    return "Hari Korra";
  })();

  const [leaderboardData, setLeaderboardData] = useState([
    { rank: 1, name: "Priya Sharma", score: 2450, badge: "🥇 Grandmaster", solved: 48, role: "Full Stack Aspirant", avatar: "P" },
    { rank: 2, name: "Aman Verma", score: 2310, badge: "🥈 Master", solved: 42, role: "Backend Developer", avatar: "A" },
    { rank: 3, name: "Rohan Mehta", score: 2190, badge: "🥉 Specialist", solved: 39, role: "Frontend Developer", avatar: "R" },
    { rank: 4, name: currentUserName, score: Math.max(2050, 2000 + localXp), badge: "⭐ Challenger (You)", solved: Math.max(35, solved.length), role: "Placement Aspirant", avatar: currentUserName.charAt(0).toUpperCase(), isCurrentUser: true },
    { rank: 5, name: "Sneha Patil", score: 1980, badge: "⭐ Candidate", solved: 31, role: "SDE Aspirant", avatar: "S" },
    { rank: 6, name: "Vikram Malhotra", score: 1840, badge: "🌱 Knight", solved: 28, role: "Core CS", avatar: "V" },
    { rank: 7, name: "Ananya Roy", score: 1720, badge: "🌱 Knight", solved: 24, role: "Data Engineer", avatar: "A" },
  ]);

  const refreshData = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/progress/leaderboard?t=" + Date.now());
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        setLeaderboardData(res.data);
      }
    } catch (err) {
      console.warn("Using offline leaderboard data:", err);
    } finally {
      setLastRefreshed(new Date());
      setTimeout(() => setLoading(false), 500);
    }
  };

  useEffect(() => {
    refreshData();
  }, [activeTab]);

  const filteredUsers = [...leaderboardData].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-8 text-slate-100 font-sans pb-10 max-w-6xl mx-auto">
      
      {/* Header & Refresh Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            🏆 Leaderboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            See how you rank among other aspirants in placement preparation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-mono hidden sm:inline">
            Updated: {lastRefreshed.toLocaleTimeString()}
          </span>
          <button
            onClick={refreshData}
            disabled={loading}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/30 flex items-center gap-2 text-sm"
          >
            <span className={loading ? "animate-spin" : ""}>🔄</span>
            <span>{loading ? "Refreshing..." : "Refresh Leaderboard"}</span>
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredUsers.slice(0, 3).map((user, idx) => {
          const podiumStyles = [
            { bg: "from-amber-500/20 via-slate-900 to-slate-900 border-amber-500/40", icon: "🥇", title: "Rank #1", text: "text-amber-400" },
            { bg: "from-slate-400/20 via-slate-900 to-slate-900 border-slate-400/40", icon: "🥈", title: "Rank #2", text: "text-slate-300" },
            { bg: "from-amber-700/20 via-slate-900 to-slate-900 border-amber-700/40", icon: "🥉", title: "Rank #3", text: "text-amber-600" },
          ][idx];

          return (
            <div
              key={user.name}
              className={`bg-gradient-to-b ${podiumStyles.bg} border rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{podiumStyles.icon}</span>
                <span className={`text-xs font-extrabold uppercase tracking-wider ${podiumStyles.text}`}>
                  {podiumStyles.title}
                </span>
              </div>

              <div className="space-y-1 mb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  {user.name}
                  {user.isCurrentUser && (
                    <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-bold">
                      YOU
                    </span>
                  )}
                </h3>
                <p className="text-xs text-slate-400">{user.role}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-sm">
                <span className="text-slate-400 text-xs">{user.solved} Problems Solved</span>
                <span className="font-black text-white text-base">{user.score} XP</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-slate-800 gap-2">
        {[
          { id: "overall", label: "Overall" },
          { id: "coding", label: "Coding" },
          { id: "quiz", label: "Quiz" },
          { id: "mock", label: "Mock Interviews" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === tab.id
                ? "border-indigo-500 text-indigo-400 bg-indigo-500/10 rounded-t-xl"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-200">
            <thead className="bg-slate-950/80 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4"># Rank</th>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Score</th>
                <th className="px-6 py-4">Badges</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredUsers.map((user, idx) => {
                const rankNum = idx + 1;
                const isUser = user.isCurrentUser;

                return (
                  <tr
                    key={idx}
                    className={`transition-colors ${
                      isUser
                        ? "bg-indigo-600/15 font-semibold text-white hover:bg-indigo-600/20"
                        : "hover:bg-slate-800/50"
                    }`}
                  >
                    {/* Rank */}
                    <td className="px-6 py-4 font-bold text-base">
                      {rankNum === 1 ? "🥇 1" : rankNum === 2 ? "🥈 2" : rankNum === 3 ? "🥉 3" : `#${rankNum}`}
                    </td>

                    {/* User */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full font-bold flex items-center justify-center text-sm ${
                          isUser ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 border border-slate-700"
                        }`}>
                          {user.avatar}
                        </div>
                        <div>
                          <span className="font-bold text-white block">
                            {user.name} {isUser && <span className="text-xs text-indigo-400 font-normal">(You)</span>}
                          </span>
                          <span className="text-xs text-slate-400">{user.role}</span>
                        </div>
                      </div>
                    </td>

                    {/* Score */}
                    <td className="px-6 py-4">
                      <span className="font-extrabold text-base text-white">{user.score}</span>
                      <span className="text-xs text-slate-400 ml-1">XP</span>
                    </td>

                    {/* Badges */}
                    <td className="px-6 py-4">
                      <span className="inline-block px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs font-medium text-slate-300">
                        {user.badge}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
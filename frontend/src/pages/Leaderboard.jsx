import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { getUserItem } from "../utils/userStorage";

export default function Leaderboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overall"); // 'overall' | 'coding' | 'quiz' | 'mock'
  const [loading, setLoading] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  // Check logged-in user state
  const currentUserRaw = localStorage.getItem("user");
  const currentUser = currentUserRaw ? JSON.parse(currentUserRaw) : null;
  const isLoggedIn = !!currentUser;

  // Real user local performance metrics (scoped to logged-in user)
  const solved = getUserItem("solved", []);
  const localXp = Number(getUserItem("xp", 0)) || 0;
  const codingXp = solved.length * 10;
  const overallXp = Math.max(localXp, codingXp);

  const quizScores = getUserItem("quizScores", []);
  const totalQuizScore = quizScores.reduce((acc, curr) => acc + (curr.score || 0), 0);

  const mockHistory = getUserItem("mockHistory", []);
  const totalMockScore = mockHistory.length * 20;

  const computeBadge = (xp) => {
    if (xp >= 500) return "🥇 Grandmaster";
    if (xp >= 250) return "🥈 Master";
    if (xp >= 100) return "🥉 Specialist";
    if (xp >= 30) return "⭐ Knight";
    return "🌱 Candidate";
  };

  const [leaderboardData, setLeaderboardData] = useState([]);

  const refreshData = async () => {
    if (!isLoggedIn) return;

    setLoading(true);
    try {
      // Build current user's real performance object
      const currentPerfUser = {
        id: currentUser.id || currentUser.email || "current_user",
        name: currentUser.name || "Logged In Aspirant",
        email: currentUser.email || "",
        role: currentUser.role || "Placement Aspirant",
        overallScore: overallXp,
        codingScore: codingXp,
        quizScore: totalQuizScore,
        mockScore: totalMockScore,
        solved: solved.length,
        badge: computeBadge(overallXp),
        avatar: (currentUser.name || "U").charAt(0).toUpperCase(),
        isCurrentUser: true
      };

      let apiUsers = [];
      try {
        const res = await api.get("/api/progress/leaderboard?t=" + Date.now());
        if (res.data && Array.isArray(res.data)) {
          apiUsers = res.data
            .filter(u => u.email !== currentUser.email)
            .map(u => ({
              id: u.id || u.email,
              name: u.name || "Aspirant",
              email: u.email,
              role: u.role || "Placement Aspirant",
              overallScore: u.score || 0,
              codingScore: u.score || 0,
              quizScore: 0,
              mockScore: 0,
              solved: u.solved || 0,
              badge: computeBadge(u.score || 0),
              avatar: (u.name || "A").charAt(0).toUpperCase(),
              isCurrentUser: false
            }));
        }
      } catch (err) {
        // API offline fallback
      }

      setLeaderboardData([currentPerfUser, ...apiUsers]);
    } finally {
      setLastRefreshed(new Date());
      setTimeout(() => setLoading(false), 300);
    }
  };

  useEffect(() => {
    refreshData();
  }, [isLoggedIn, activeTab]);

  // Tab filtering & sorting
  const getTabScore = (user) => {
    if (activeTab === "coding") return user.codingScore || (user.solved * 10);
    if (activeTab === "quiz") return user.quizScore || 0;
    if (activeTab === "mock") return user.mockScore || 0;
    return user.overallScore || 0;
  };

  const filteredUsers = [...leaderboardData].sort((a, b) => getTabScore(b) - getTabScore(a));

  if (!isLoggedIn) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center text-slate-100 font-sans">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-10 shadow-2xl backdrop-blur-md">
          <div className="text-6xl mb-6">🔐</div>
          <h1 className="text-3xl font-extrabold text-white mb-3">
            Authentication Required
          </h1>
          <p className="text-slate-400 text-base max-w-md mx-auto mb-8">
            The Leaderboard dynamically tracks and ranks performance for logged-in users only. Please log in or register to join the leaderboard!
          </p>
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/25 transition-all text-base"
          >
            🔑 Log In to View Leaderboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-slate-100 font-sans pb-10 max-w-6xl mx-auto">
      
      {/* Header & Refresh Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            🏆 Real Performance Leaderboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Real-time rankings calculated directly from authenticated user activities.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-mono hidden sm:inline">
            Updated: {lastRefreshed.toLocaleTimeString()}
          </span>
          <button
            onClick={refreshData}
            disabled={loading}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/30 flex items-center gap-2 text-sm cursor-pointer"
          >
            <span className={loading ? "animate-spin" : ""}>🔄</span>
            <span>{loading ? "Refreshing..." : "Refresh Scores"}</span>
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
          ][idx] || { bg: "from-slate-800 via-slate-900 to-slate-900 border-slate-700", icon: "⭐", title: `Rank #${idx+1}`, text: "text-slate-400" };

          const score = getTabScore(user);

          return (
            <div
              key={user.id || idx}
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
                <span className="text-slate-400 text-xs">{user.solved} Solved</span>
                <span className="font-black text-white text-base">{score} XP</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-slate-800 gap-2">
        {[
          { id: "overall", label: "Overall XP" },
          { id: "coding", label: "Coding Solved" },
          { id: "quiz", label: "Quiz Scores" },
          { id: "mock", label: "Mock Interviews" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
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
                <th className="px-6 py-4">Logged-In User</th>
                <th className="px-6 py-4">Performance Score</th>
                <th className="px-6 py-4">Earned Badge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-slate-400">
                    No logged-in user performance data recorded yet.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user, idx) => {
                  const rankNum = idx + 1;
                  const isUser = user.isCurrentUser;
                  const score = getTabScore(user);

                  return (
                    <tr
                      key={user.id || idx}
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
                            <span className="text-xs text-slate-400">{user.email || user.role}</span>
                          </div>
                        </div>
                      </td>

                      {/* Score */}
                      <td className="px-6 py-4">
                        <span className="font-extrabold text-base text-white">{score}</span>
                        <span className="text-xs text-slate-400 ml-1">XP ({user.solved} solved)</span>
                      </td>

                      {/* Badges */}
                      <td className="px-6 py-4">
                        <span className="inline-block px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs font-medium text-slate-300">
                          {user.badge}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
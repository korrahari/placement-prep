import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUserItem } from "../utils/userStorage";

export default function ContestHistory() {
  const navigate = useNavigate();

  // Authentication Check
  const currentUserRaw = localStorage.getItem("user");
  const currentUser = currentUserRaw ? JSON.parse(currentUserRaw) : null;
  const isLoggedIn = !!currentUser;

  // Gather actual contest records where user participated and solved problems
  const contests = (() => {
    if (!isLoggedIn) return [];

    const storedHistory = getUserItem("contestHistory", []);
    const mergedMap = new Map();

    // 1. Load explicitly submitted contest records
    storedHistory.forEach((c) => {
      mergedMap.set(c.contest || c.id, c);
    });

    // 2. Scan active contest states (Week 45 to Week 50) for uncommitted attempts with solved problems
    [48, 47, 46, 45].forEach((weekNum) => {
      const contestName = `Weekly Contest #${weekNum}`;
      if (!mergedMap.has(contestName)) {
        try {
          const weekState = getUserItem(`active_contest_state_w${weekNum}`, null);
          if (weekState) {
            const solvedItems = Object.values(weekState).filter((s) => s.solved);
            if (solvedItems.length > 0) {
              const score = solvedItems.reduce((acc, curr) => acc + (curr.score || 0), 0);
              mergedMap.set(contestName, {
                id: `W${weekNum}-auto`,
                contest: contestName,
                date: "Recent Attempt",
                score: score,
                maxScore: 2500,
                solvedCount: solvedItems.length,
                totalQuestions: 4,
                xp: Math.round(score / 10) + 50,
                rank: score > 2000 ? "#4" : score > 1000 ? "#12" : "#45",
              });
            }
          }
        } catch (e) {}
      }
    });

    return Array.from(mergedMap.values());
  })();

  const totalContests = contests.length;
  const totalXp = contests.reduce((sum, c) => sum + (c.xp || 0), 0);
  const bestScore = contests.reduce((max, c) => Math.max(max, c.score || 0), 0);
  const totalSolved = contests.reduce((sum, c) => sum + (c.solvedCount || 0), 0);

  if (!isLoggedIn) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center text-slate-100 font-sans p-6">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-10 shadow-2xl backdrop-blur-md">
          <div className="text-6xl mb-6">📜</div>
          <h1 className="text-3xl font-extrabold text-white mb-3">
            Authentication Required
          </h1>
          <p className="text-slate-400 text-base max-w-md mx-auto mb-8">
            Contest History tracks past weekly contest attempts, scores, and XP for authenticated users. Please log in to access your contest history!
          </p>
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-violet-500/25 transition-all text-base cursor-pointer"
          >
            🔑 Log In to View Contest History
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-slate-800/80 border border-slate-700/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-bold uppercase tracking-wider">
            <span>📜 Contest Performance Archive</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">{currentUser?.name || "Your"} Weekly Contest History</h1>
          <p className="text-slate-400 text-sm max-w-xl">
            Track your weekly competitive coding progress, solved challenge counts, global rank placements, and earned XP.
          </p>
        </div>

        <Link
          to="/contest"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-violet-500/25 active:scale-95 transition-all flex items-center gap-2"
        >
          <span>Enter Live Weekly Contest</span>
          <span>🏆</span>
        </Link>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
          <span className="text-xs text-slate-400 font-semibold uppercase">Contests Attended</span>
          <div className="text-3xl font-extrabold text-white">{totalContests}</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
          <span className="text-xs text-slate-400 font-semibold uppercase">Total Solved</span>
          <div className="text-3xl font-extrabold text-sky-400">{totalSolved} Problems</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
          <span className="text-xs text-slate-400 font-semibold uppercase">Total XP Earned</span>
          <div className="text-3xl font-extrabold text-emerald-400">+{totalXp} XP</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
          <span className="text-xs text-slate-400 font-semibold uppercase">Highest Score</span>
          <div className="text-3xl font-extrabold text-amber-400">{bestScore} Pts</div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center justify-between">
          <span>Attempted Contests</span>
          <span className="text-xs text-slate-400 font-normal">Candidate: <strong className="text-white">{currentUser?.email || currentUser?.name}</strong></span>
        </h3>

        {contests.length === 0 ? (
          <div className="p-12 text-center space-y-4 border border-dashed border-slate-700 rounded-2xl">
            <span className="text-4xl block">🏆</span>
            <h4 className="text-lg font-bold text-white">No Contests Attempted Yet</h4>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              Join the active Weekly Contest to solve challenges, compete against global developers, and record your performance!
            </p>
            <Link
              to="/contest"
              className="inline-block px-6 py-2.5 rounded-xl bg-violet-600 text-white font-bold text-xs hover:bg-violet-500 transition-all"
            >
              Take First Weekly Contest
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/80 text-xs uppercase text-slate-400 font-semibold">
                <tr>
                  <th className="p-3.5 rounded-l-xl">Contest Title</th>
                  <th className="p-3.5">Date</th>
                  <th className="p-3.5">Global Rank</th>
                  <th className="p-3.5">Points Scored</th>
                  <th className="p-3.5">Challenges Solved</th>
                  <th className="p-3.5 rounded-r-xl">XP Earned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {contests.map((contest, index) => (
                  <tr key={index} className="hover:bg-slate-800/60 transition-colors">
                    <td className="p-3.5 font-bold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-violet-400"></span>
                      <span>{contest.contest || "Weekly Contest"}</span>
                    </td>
                    <td className="p-3.5 text-slate-400">{contest.date || "Today"}</td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold font-mono">
                        {contest.rank || "#12"}
                      </span>
                    </td>
                    <td className="p-3.5 font-extrabold text-violet-400">
                      {contest.score} / {contest.maxScore || 2500} Pts
                    </td>
                    <td className="p-3.5 font-medium text-emerald-400">
                      {contest.solvedCount || 0} / {contest.totalQuestions || 4} Solved
                    </td>
                    <td className="p-3.5 font-bold text-emerald-400">
                      +{contest.xp} XP
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
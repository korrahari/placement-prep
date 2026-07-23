import React from "react";
import { Link } from "react-router-dom";

export default function ContestHistory() {
  const contests = JSON.parse(localStorage.getItem("contestHistory")) || [];

  const totalContests = contests.length;
  const totalXp = contests.reduce((sum, c) => sum + (c.xp || 0), 0);
  const bestScore = contests.reduce((max, c) => Math.max(max, c.score || 0), 0);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-slate-800/80 border border-slate-700/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-bold uppercase tracking-wider">
            <span>📜 Contest Performance Archive</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Your Weekly Contest History</h1>
          <p className="text-slate-400 text-sm max-w-xl">
            Track your weekly competitive coding progress, global rank placements, and total earned XP.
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
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
          <span className="text-xs text-slate-400 font-semibold uppercase">Contests Attended</span>
          <div className="text-3xl font-extrabold text-white">{totalContests}</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
          <span className="text-xs text-slate-400 font-semibold uppercase">Total XP Earned</span>
          <div className="text-3xl font-extrabold text-emerald-400">+{totalXp} XP</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
          <span className="text-xs text-slate-400 font-semibold uppercase">Highest Contest Score</span>
          <div className="text-3xl font-extrabold text-amber-400">{bestScore} Pts</div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center justify-between">
          <span>Past Submissions</span>
          <span className="text-xs text-slate-400 font-normal">Stored in local candidate profile</span>
        </h3>

        {contests.length === 0 ? (
          <div className="p-12 text-center space-y-4 border border-dashed border-slate-700 rounded-2xl">
            <span className="text-4xl block">🏆</span>
            <h4 className="text-lg font-bold text-white">No Contests Attempted Yet</h4>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              Join the active Weekly Contest to compete against global developers, test your problem-solving speed, and boost your rating!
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
                  <th className="p-3.5">Score</th>
                  <th className="p-3.5">Solved</th>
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
                      {contest.solvedCount || 3} / {contest.totalQuestions || 4} Solved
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
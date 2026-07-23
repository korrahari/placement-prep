import React, { useState, useEffect } from "react";
import { getUserItem } from "../utils/userStorage";

export default function Profile() {
  const [userName, setUserName] = useState("Hari");
  const [userEmail, setUserEmail] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState("");

  const solved = getUserItem("solved", []);
  const xp = Number(getUserItem("xp", 0)) || 0;
  const streak = Number(getUserItem("streak", 0)) || 0;

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("user") || "{}");
      if (stored.name) {
        setUserName(stored.name);
        setTempName(stored.name);
      }
      if (stored.email) {
        setUserEmail(stored.email);
      }
    } catch (e) {
      console.log("Error reading profile user details:", e);
    }
  }, []);

  const saveName = () => {
    if (!tempName.trim()) return;
    setUserName(tempName.trim());
    try {
      const stored = JSON.parse(localStorage.getItem("user") || "{}");
      stored.name = tempName.trim();
      localStorage.setItem("user", JSON.stringify(stored));
    } catch (e) {
      console.log("Error saving profile name:", e);
    }
    setIsEditing(false);
  };

  const rank =
    xp >= 100
      ? "Coding Master"
      : xp >= 60
      ? "Advanced"
      : xp >= 30
      ? "Intermediate"
      : "Beginner";

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-10 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/20">
            👤
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              My Profile Details
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Manage user details, track performance, and inspect unlocked badges.
            </p>
          </div>
        </div>

        {/* User Info Details Card */}
        <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>🪪</span> User Details
            </h2>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs font-semibold px-3.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                ✏️ Edit Name
              </button>
            ) : (
              <button
                onClick={saveName}
                className="text-xs font-semibold px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors cursor-pointer"
              >
                ✓ Save Details
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/70 p-6 rounded-xl border border-slate-800">
            <div>
              <span className="text-xs text-slate-400 font-semibold block uppercase">Full Name</span>
              {isEditing ? (
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="mt-1 px-3 py-1.5 bg-slate-800 border border-slate-600 text-white rounded-lg w-full text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              ) : (
                <span className="text-xl font-bold text-white">{userName}</span>
              )}
            </div>

            {userEmail && (
              <div>
                <span className="text-xs text-slate-400 font-semibold block uppercase">Email Address</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-base font-medium text-slate-300">{userEmail}</span>
                  {(userEmail.includes("@gmail.com") || userEmail.includes("@google.com") || userEmail.includes("google")) && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-950/60 text-blue-300 border border-blue-600/40">
                      <svg style={{ width: "12px", height: "12px", minWidth: "12px", minHeight: "12px" }} viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                        <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.41l3.99-3.14z" />
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z" />
                      </svg>
                      Google Account
                    </span>
                  )}
                </div>
              </div>
            )}

            <div>
              <span className="text-xs text-slate-400 font-semibold block uppercase">Rank Status</span>
              <span className="text-base font-bold text-indigo-400">{rank}</span>
            </div>

            <div>
              <span className="text-xs text-slate-400 font-semibold block uppercase">Total Solved</span>
              <span className="text-base font-bold text-emerald-400">{solved.length} Problems</span>
            </div>

            <div>
              <span className="text-xs text-slate-400 font-semibold block uppercase">Experience XP</span>
              <span className="text-base font-bold text-amber-400">⚡ {xp} XP</span>
            </div>

            <div>
              <span className="text-xs text-slate-400 font-semibold block uppercase">Current Streak</span>
              <span className="text-base font-bold text-rose-400">🔥 {streak} Days</span>
            </div>
          </div>
        </div>

        {/* Badges Card */}
        <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-6 md:p-8 shadow-xl space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>🏅</span> Achieved Badges
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className={`p-4 rounded-xl border flex items-center gap-3 ${solved.length >= 1 ? "bg-amber-950/40 border-amber-600/40 text-amber-300" : "bg-slate-900/40 border-slate-800 text-slate-500 opacity-60"}`}>
              <span className="text-2xl">🥉</span>
              <div>
                <div className="font-bold text-sm">First Solve</div>
                <div className="text-xs">Solve 1 problem</div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border flex items-center gap-3 ${solved.length >= 5 ? "bg-slate-800 border-slate-600 text-slate-200" : "bg-slate-900/40 border-slate-800 text-slate-500 opacity-60"}`}>
              <span className="text-2xl">🥈</span>
              <div>
                <div className="font-bold text-sm">Problem Solver</div>
                <div className="text-xs">Solve 5 problems</div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border flex items-center gap-3 ${solved.length >= 8 ? "bg-yellow-950/40 border-yellow-600/40 text-yellow-300" : "bg-slate-900/40 border-slate-800 text-slate-500 opacity-60"}`}>
              <span className="text-2xl">🥇</span>
              <div>
                <div className="font-bold text-sm">Coding Master</div>
                <div className="text-xs">Solve 8 problems</div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border flex items-center gap-3 ${xp >= 100 ? "bg-indigo-950/40 border-indigo-600/40 text-indigo-300" : "bg-slate-900/40 border-slate-800 text-slate-500 opacity-60"}`}>
              <span className="text-2xl">🚀</span>
              <div>
                <div className="font-bold text-sm">Legend</div>
                <div className="text-xs">Reach 100+ XP</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
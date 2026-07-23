import React, { useState, useEffect } from "react";
import api from "../services/api";
import { getUserItem, setUserItem } from "../utils/userStorage";

export default function GitHubAnalyzer() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = getUserItem("github_analysis", null);
    if (saved) {
      if (saved.username) setUsername(saved.username);
      if (saved.profile) setProfile(saved.profile);
      if (saved.repos) setRepos(saved.repos);
    }
  }, []);

  const analyze = async () => {
    if (!username.trim()) {
      alert("Please enter a GitHub Username");
      return;
    }

    setLoading(true);
    setError("");
    setProfile(null);
    setRepos([]);

    try {
      const res = await api.post("/api/github/analyze", { username: username.trim() });
      setProfile(res.data.profile);
      setRepos(res.data.repos || []);
      setUserItem("github_analysis", {
        username: username.trim(),
        profile: res.data.profile,
        repos: res.data.repos || []
      });
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "GitHub User Not Found");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      analyze();
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-700 to-slate-800 border border-slate-700 flex items-center justify-center text-2xl shadow-lg">
            🐙
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              GitHub Profile Analyzer
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Enter any GitHub username to inspect profile metrics, stats, and repositories.
            </p>
          </div>
        </div>

        {/* Input Bar */}
        <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center gap-4">
          <input
            type="text"
            placeholder="Enter GitHub Username (e.g. torvalds, gaearon)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full px-4 py-3.5 bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
          <button
            onClick={analyze}
            disabled={loading}
            className="w-full md:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Fetching...</span>
              </>
            ) : (
              <span>Analyze Profile</span>
            )}
          </button>
        </div>

        {error && (
          <div className="bg-rose-950/60 border border-rose-700/50 text-rose-300 p-4 rounded-xl text-sm flex items-center justify-between">
            <span>⚠️ {error}</span>
          </div>
        )}

        {/* Profile Details Card */}
        {profile && (
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 md:p-8 shadow-xl space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <img
                src={profile.avatar_url}
                alt={profile.login}
                className="w-28 h-28 rounded-full border-4 border-indigo-500/30 shadow-lg"
              />
              <div className="flex-1 text-center md:text-left space-y-2">
                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <h2 className="text-2xl font-bold text-white">
                    {profile.name || profile.login}
                  </h2>
                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-indigo-400 hover:underline"
                  >
                    @{profile.login} ↗
                  </a>
                </div>
                {profile.bio && (
                  <p className="text-slate-300 text-sm max-w-2xl">
                    {profile.bio}
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-2 text-xs font-semibold text-slate-400">
                  <span className="bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700">
                    👥 Followers: <strong className="text-white">{profile.followers}</strong>
                  </span>
                  <span className="bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700">
                    🤝 Following: <strong className="text-white">{profile.following}</strong>
                  </span>
                  <span className="bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700">
                    📦 Repositories: <strong className="text-white">{profile.public_repos}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Repositories Grid */}
        {repos.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>📚</span> Public Repositories ({repos.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {repos.map((repo) => (
                <div
                  key={repo.id}
                  className="bg-slate-800/60 border border-slate-700/80 hover:border-indigo-500/50 p-5 rounded-2xl transition-all shadow-md flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base font-bold text-indigo-300 hover:text-indigo-200 hover:underline flex items-center justify-between"
                    >
                      <span>{repo.name}</span>
                      <span className="text-xs text-slate-400 font-normal">↗</span>
                    </a>
                    <p className="text-slate-400 text-xs line-clamp-2 min-h-[32px]">
                      {repo.description || "No description provided."}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-slate-700/50 text-xs text-slate-300">
                    {repo.language && (
                      <span className="font-semibold text-indigo-400">
                        ⚡ {repo.language}
                      </span>
                    )}
                    <span>⭐ {repo.stargazers_count}</span>
                    <span>🍴 {repo.forks_count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
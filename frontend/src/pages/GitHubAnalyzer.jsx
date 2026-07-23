import React, { useState } from "react";
import api from "../services/api";

// Language color mapping for top tech stacks
const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Go: "#00ADD8",
  Rust: "#dea584",
  PHP: "#4F5D95",
  Ruby: "#701516",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Shell: "#89e051",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  Dart: "#00B4AB",
};

export default function GitHubAnalyzer() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Repo filtering & sorting state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("ALL");
  const [sortBy, setSortBy] = useState("stars"); // 'stars' | 'forks' | 'updated' | 'name'

  const analyze = async (targetUser = username) => {
    const userToFetch = targetUser.trim();
    if (!userToFetch) {
      setErrorMsg("Please enter a valid GitHub username");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await api.post("/api/github/analyze", { username: userToFetch });
      if (res.data && res.data.profile) {
        setProfile(res.data.profile);
        setRepos(res.data.repos || []);
        setUsername(userToFetch);
      } else {
        setErrorMsg("GitHub User Not Found");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.message || "GitHub User Not Found. Please check spelling.");
      setProfile(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  // Quick sample loader
  const handleSampleClick = (sampleUser) => {
    setUsername(sampleUser);
    analyze(sampleUser);
  };

  // Calculated Stats
  const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
  const totalForks = repos.reduce((acc, r) => acc + (r.forks_count || 0), 0);

  // Language Breakdown Calculation
  const languageCounts = {};
  repos.forEach((r) => {
    if (r.language) {
      languageCounts[r.language] = (languageCounts[r.language] || 0) + 1;
    }
  });

  const totalLangRepos = Object.values(languageCounts).reduce((a, b) => a + b, 0);
  const languageStats = Object.entries(languageCounts)
    .map(([lang, count]) => ({
      language: lang,
      count,
      percentage: totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0,
      color: LANGUAGE_COLORS[lang] || "#8b5cf6",
    }))
    .sort((a, b) => b.count - a.count);

  const availableLanguages = ["ALL", ...Object.keys(languageCounts)];

  // Developer Score Calculation (0 to 100)
  const calculateScore = () => {
    if (!profile) return 0;
    let score = 30; // base score for having profile
    score += Math.min(profile.public_repos * 1.5, 25);
    score += Math.min(totalStars * 2, 25);
    score += Math.min(totalForks * 3, 10);
    score += Math.min(profile.followers * 0.5, 10);
    return Math.min(Math.round(score), 100);
  };

  const devScore = calculateScore();
  const getDevGrade = (s) => {
    if (s >= 90) return { grade: "S+", label: "Elite Open Source Contributor", color: "text-purple-400" };
    if (s >= 75) return { grade: "A+", label: "Strong Developer Profile", color: "text-emerald-400" };
    if (s >= 60) return { grade: "A", label: "Active Software Engineer", color: "text-indigo-400" };
    if (s >= 45) return { grade: "B+", label: "Promising Developer", color: "text-blue-400" };
    return { grade: "B", label: "Building Portfolio", color: "text-amber-400" };
  };

  const devGradeInfo = getDevGrade(devScore);

  // Filter & Sort Repositories
  const filteredRepos = repos
    .filter((r) => {
      const matchesSearch =
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.description && r.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesLang = selectedLanguage === "ALL" || r.language === selectedLanguage;
      return matchesSearch && matchesLang;
    })
    .sort((a, b) => {
      if (sortBy === "stars") return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      if (sortBy === "forks") return (b.forks_count || 0) - (a.forks_count || 0);
      if (sortBy === "updated") return new Date(b.updated_at) - new Date(a.updated_at);
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8 font-sans">
      {/* Page Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight flex items-center gap-3">
              <span className="text-4xl">🐙</span>
              <span>GitHub Profile & Code Analyzer</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Evaluate developer portfolios, analyze key metrics, technical stack breakdown, and placement readiness.
            </p>
          </div>

          {/* Sample quick profile chips */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-medium">Try Sample:</span>
            {["gaearon", "yyx990803", "torvalds"].map((sample) => (
              <button
                key={sample}
                onClick={() => handleSampleClick(sample)}
                className="px-2.5 py-1 text-xs font-semibold bg-slate-900 border border-slate-800 hover:border-indigo-500 text-indigo-300 rounded-lg transition"
              >
                @{sample}
              </button>
            ))}
          </div>
        </div>

        {/* Username Search Input Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl backdrop-blur">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              analyze();
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-3.5 text-slate-500 text-base">🔍</span>
              <input
                type="text"
                placeholder="Enter GitHub username (e.g. torvalds, gaearon)..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-800 text-slate-100 placeholder-slate-400 border border-slate-700 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-sm outline-none transition shadow-inner"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl text-sm transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Analyzing...</span>
                </>
              ) : (
                <span>🚀 Analyze Profile</span>
              )}
            </button>
          </form>

          {errorMsg && (
            <div className="mt-3 p-3 bg-red-900/30 border border-red-800/50 rounded-xl text-red-300 text-xs flex items-center gap-2">
              <span>⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Analysis Display */}
      {profile && (
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Profile Overview Glassmorphic Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            {/* Background ambient glow */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
              {/* Avatar with Glow Ring */}
              <div className="relative">
                <img
                  src={profile.avatar_url}
                  alt={profile.login}
                  className="w-28 h-28 rounded-full border-2 border-indigo-500/40 shadow-2xl object-cover"
                />
                <span className="absolute bottom-0 right-0 bg-emerald-500 border-2 border-slate-900 w-5 h-5 rounded-full" title="Active"></span>
              </div>

              {/* Bio & Details */}
              <div className="flex-1 text-center md:text-left space-y-2">
                <div className="flex flex-col md:flex-row md:items-center gap-2">
                  <h2 className="text-2xl font-bold text-slate-100 tracking-tight">
                    {profile.name || profile.login}
                  </h2>
                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold flex items-center gap-1 self-center md:self-auto"
                  >
                    <span>@{profile.login}</span>
                    <span className="text-xs">↗</span>
                  </a>
                </div>

                {profile.bio && (
                  <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                    {profile.bio}
                  </p>
                )}

                {/* Metadata tags */}
                <div className="flex flex-wrap justify-center md:justify-start gap-y-1 gap-x-4 text-xs text-slate-400 pt-1">
                  {profile.company && <span>🏢 {profile.company}</span>}
                  {profile.location && <span>📍 {profile.location}</span>}
                  {profile.blog && (
                    <a
                      href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-400 hover:underline"
                    >
                      🌐 {profile.blog}
                    </a>
                  )}
                  {profile.email && <span>📧 {profile.email}</span>}
                </div>
              </div>

              {/* Developer Impact Score Box */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center min-w-[180px] shadow-inner">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  GitHub Dev Score
                </span>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-extrabold text-indigo-400">{devScore}</span>
                  <span className="text-slate-500 text-xs font-semibold">/100</span>
                </div>
                <div className={`text-xs font-bold mt-1 ${devGradeInfo.color}`}>
                  Grade {devGradeInfo.grade} — {devGradeInfo.label}
                </div>
              </div>
            </div>
          </div>

          {/* Key Metrics Grid (4 Cards) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow flex items-center gap-3">
              <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl text-2xl">⭐</div>
              <div>
                <span className="text-2xl font-bold text-slate-100">{totalStars}</span>
                <p className="text-xs text-slate-400 font-medium">Total Stars Earned</p>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow flex items-center gap-3">
              <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl text-2xl">🍴</div>
              <div>
                <span className="text-2xl font-bold text-slate-100">{totalForks}</span>
                <p className="text-xs text-slate-400 font-medium">Total Project Forks</p>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow flex items-center gap-3">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl text-2xl">📦</div>
              <div>
                <span className="text-2xl font-bold text-slate-100">{profile.public_repos}</span>
                <p className="text-xs text-slate-400 font-medium">Public Repositories</p>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl text-2xl">👥</div>
              <div>
                <span className="text-2xl font-bold text-slate-100">{profile.followers}</span>
                <p className="text-xs text-slate-400 font-medium">GitHub Followers</p>
              </div>
            </div>
          </div>

          {/* Section: Language Stack Breakdown & Placement Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Language Breakdown Card (2 cols) */}
            <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <span>💻</span> Primary Tech Stack Distribution
              </h3>

              {languageStats.length > 0 ? (
                <div>
                  {/* Multi-color percentage progress bar */}
                  <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden flex mb-4 border border-slate-700/50">
                    {languageStats.map((item) => (
                      <div
                        key={item.language}
                        style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                        className="h-full transition-all hover:opacity-90"
                        title={`${item.language}: ${item.percentage}% (${item.count} repos)`}
                      />
                    ))}
                  </div>

                  {/* Legend list */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {languageStats.slice(0, 6).map((item) => (
                      <div key={item.language} className="flex items-center justify-between bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full inline-block"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-xs font-semibold text-slate-200">{item.language}</span>
                        </div>
                        <span className="text-xs font-bold text-slate-400">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">No primary language statistics detected in public repos.</p>
              )}
            </div>

            {/* Resume & Placement Recommendation Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
              <h3 className="text-base font-bold text-indigo-400 flex items-center gap-2">
                <span>💡</span> Placement Recommendations
              </h3>

              <div className="space-y-2.5 text-xs text-slate-300">
                {languageStats.length > 0 && (
                  <div className="p-2.5 bg-slate-950/70 rounded-xl border border-slate-800 flex gap-2 items-start">
                    <span>✨</span>
                    <div>
                      <strong className="text-indigo-300 block">Core Tech Stack:</strong>
                      Highlight <span className="text-indigo-200 font-semibold">{languageStats[0].language}</span> as your primary language on your resume and ATS profile.
                    </div>
                  </div>
                )}

                <div className="p-2.5 bg-slate-950/70 rounded-xl border border-slate-800 flex gap-2 items-start">
                  <span>📌</span>
                  <div>
                    <strong className="text-indigo-300 block">Pinned Repositories:</strong>
                    Ensure your top starred projects feature detailed READMEs, architecture diagrams, and live demo links.
                  </div>
                </div>

                {totalStars > 10 && (
                  <div className="p-2.5 bg-slate-950/70 rounded-xl border border-slate-800 flex gap-2 items-start">
                    <span>⭐</span>
                    <div>
                      <strong className="text-emerald-300 block">Open Source Impact:</strong>
                      You have earned {totalStars} stars! Feature these project links directly in your resume project section.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section: Repositories Dashboard */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
                <span>📁</span> Public Repositories ({filteredRepos.length})
              </h3>

              {/* Filters & Sorting */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Search query input */}
                <input
                  type="text"
                  placeholder="Filter repos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-900 text-xs text-slate-200 placeholder-slate-500 border border-slate-800 focus:border-indigo-500 rounded-lg px-3 py-1.5 outline-none"
                />

                {/* Language filter */}
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="bg-slate-900 text-xs text-slate-300 border border-slate-800 rounded-lg px-2.5 py-1.5 outline-none font-medium"
                >
                  {availableLanguages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang === "ALL" ? "All Languages" : lang}
                    </option>
                  ))}
                </select>

                {/* Sort selector */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-900 text-xs text-slate-300 border border-slate-800 rounded-lg px-2.5 py-1.5 outline-none font-medium"
                >
                  <option value="stars">Sort by Stars ⭐</option>
                  <option value="forks">Sort by Forks 🍴</option>
                  <option value="updated">Recently Updated 🕒</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>
            </div>

            {/* Repositories Cards Grid */}
            {filteredRepos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredRepos.map((repo) => (
                  <div
                    key={repo.id}
                    className="bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-5 shadow-lg transition duration-200 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-base font-bold text-indigo-400 group-hover:text-indigo-300 transition tracking-tight flex items-center gap-1.5"
                        >
                          <span>{repo.name}</span>
                          <span className="text-xs">↗</span>
                        </a>
                        {repo.stargazers_count > 0 && (
                          <span className="px-2 py-0.5 bg-amber-500/10 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/20 flex items-center gap-1">
                            ⭐ {repo.stargazers_count}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                        {repo.description || "No description provided."}
                      </p>

                      {/* Topics / Tags */}
                      {repo.topics && repo.topics.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {repo.topics.slice(0, 4).map((topic) => (
                            <span key={topic} className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded-md text-[10px] font-medium">
                              #{topic}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card Footer Info */}
                    <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-800/80 pt-3 mt-2">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <span className="flex items-center gap-1.5 font-medium text-slate-300">
                            <span
                              className="w-2.5 h-2.5 rounded-full inline-block"
                              style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || "#6366f1" }}
                            />
                            <span>{repo.language}</span>
                          </span>
                        )}
                        {repo.forks_count > 0 && <span>🍴 {repo.forks_count}</span>}
                      </div>

                      <span className="text-[11px]">
                        Updated {new Date(repo.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-xs">
                No repositories match your current filter criteria.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import codingQuestions from "../data/codingQuestions";
import { getUserItem, setUserItem } from "../utils/userStorage";

export default function CodingPractice() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");
  const [company, setCompany] = useState("All");
  const [showFavorites, setShowFavorites] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(50);
  const [showResetModal, setShowResetModal] = useState(false);

  const [favorites, setFavorites] = useState(() =>
    getUserItem("favorites", [])
  );

  const questions = codingQuestions;

  const solved = useMemo(() => 
    getUserItem("solved", []),
    []
  );
  
  const xp = Number(getUserItem("xp", 0)) || 0;
  const streak = Number(getUserItem("streak", 0)) || 0;

  const toggleFavorite = (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter((favId) => favId !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    setUserItem("favorites", updated);
  };

  // Stats calculations
  const totalCount = questions.length;
  const solvedCount = solved.length;
  const completionPercentage = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  const easyTotal = useMemo(() => questions.filter((q) => q.difficulty === "Easy").length, [questions]);
  const mediumTotal = useMemo(() => questions.filter((q) => q.difficulty === "Medium").length, [questions]);
  const hardTotal = useMemo(() => questions.filter((q) => q.difficulty === "Hard").length, [questions]);

  const easySolved = useMemo(() => questions.filter((q) => q.difficulty === "Easy" && solved.includes(q.id)).length, [questions, solved]);
  const mediumSolved = useMemo(() => questions.filter((q) => q.difficulty === "Medium" && solved.includes(q.id)).length, [questions, solved]);
  const hardSolved = useMemo(() => questions.filter((q) => q.difficulty === "Hard" && solved.includes(q.id)).length, [questions, solved]);

  const rank = xp >= 100 ? "Coding Master 🏆" : xp >= 60 ? "Advanced ⚡" : xp >= 30 ? "Intermediate 🚀" : "Beginner 🌱";

  // Filtered Questions
  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchesCompany = company === "All" || q.companies?.includes(company);
      const matchesFavorite = !showFavorites || favorites.includes(q.id);
      const matchesSearch =
        q.title.toLowerCase().includes(search.toLowerCase()) ||
        q.topic.toLowerCase().includes(search.toLowerCase()) ||
        (q.description && q.description.toLowerCase().includes(search.toLowerCase()));
      const matchesDifficulty = difficulty === "All" || q.difficulty === difficulty;
      const matchesTopic = topic === "All" || q.topic === topic;

      return matchesSearch && matchesDifficulty && matchesTopic && matchesCompany && matchesFavorite;
    });
  }, [questions, search, difficulty, topic, company, showFavorites, favorites]);

  const totalPages = Math.ceil(filteredQuestions.length / perPage) || 1;
  const startIdx = (page - 1) * perPage;
  const currentQuestions = filteredQuestions.slice(startIdx, startIdx + perPage);

  useEffect(() => {
    setPage(1);
  }, [search, difficulty, topic, company, showFavorites, perPage]);

  // Featured Topic Quick Pills
  const featuredTopics = [
    { name: "All", label: "All Topics", icon: "🌐" },
    { name: "Linked List", label: "Linked List (LL)", icon: "🔗", highlight: true },
    { name: "Array", label: "Arrays & Vectors", icon: "📊" },
    { name: "String", label: "Strings & Text", icon: "🔤" },
    { name: "Tree", label: "Trees & BST", icon: "🌲" },
    { name: "DP", label: "Dynamic Programming", icon: "⚡" },
    { name: "Graph", label: "Graphs & DFS/BFS", icon: "🕸️" },
    { name: "Stack", label: "Stack & Queue", icon: "🧱" },
    { name: "Binary Search", label: "Binary Search", icon: "🎯" }
  ];

  // Featured Companies Pills
  const featuredCompanies = ["All", "Amazon", "Google", "Meta", "Microsoft", "Apple", "Uber"];

  // Linked List Count
  const llCount = questions.filter((q) => q.topic === "Linked List").length;
  const llSolvedCount = questions.filter((q) => q.topic === "Linked List" && solved.includes(q.id)).length;

  return (
    <div
      style={{
        padding: "30px",
        background: "linear-gradient(135deg, #0b0f19 0%, #111827 100%)",
        minHeight: "100vh",
        color: "#f3f4f6",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
      }}
    >
      {/* HEADER SECTION */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "16px",
          padding: "28px 32px",
          marginBottom: "28px",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "800",
                margin: "0 0 8px 0",
                background: "linear-gradient(90deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              💻 Algorithm & Coding Arena
            </h1>
            <p style={{ margin: 0, color: "#9ca3af", fontSize: "15px" }}>
              Master Data Structures & Algorithms with industry-standard interview coding challenges.
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link
              to="/leaderboard"
              style={{
                background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                color: "white",
                padding: "10px 18px",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "14px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)"
              }}
            >
              🏆 Leaderboard
            </Link>
            <Link
              to="/contest"
              style={{
                background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
                color: "white",
                padding: "10px 18px",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "14px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 12px rgba(217, 119, 6, 0.3)"
              }}
            >
              ⚔️ Weekly Contest
            </Link>
          </div>
        </div>

        {/* TOPIC QUICK ACCESS PILLS */}
        <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
          <div style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#64748b", marginBottom: "12px" }}>
            🎯 Quick Topic Access
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
            {featuredTopics.map((t) => {
              const isActive = topic === t.name;
              const count = t.name === "All" ? totalCount : questions.filter((q) => q.topic === t.name).length;
              return (
                <button
                  key={t.name}
                  onClick={() => setTopic(t.name)}
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
                      : t.highlight
                      ? "rgba(59, 130, 246, 0.15)"
                      : "rgba(255, 255, 255, 0.04)",
                    border: isActive
                      ? "1px solid #60a5fa"
                      : t.highlight
                      ? "1px solid rgba(96, 165, 250, 0.4)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    color: isActive ? "#ffffff" : t.highlight ? "#93c5fd" : "#9ca3af",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontWeight: isActive || t.highlight ? "700" : "500",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "all 0.2s ease",
                    boxShadow: isActive ? "0 4px 12px rgba(37, 99, 235, 0.4)" : "none"
                  }}
                >
                  <span>{t.icon}</span>
                  <span>{t.label}</span>
                  <span
                    style={{
                      background: isActive ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.3)",
                      padding: "2px 8px",
                      borderRadius: "10px",
                      fontSize: "11px"
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* DASHBOARD STATS CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px", marginBottom: "28px" }}>
        {/* Total Solved Card */}
        <div
          style={{
            background: "#1e293b",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            padding: "20px",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", color: "#9ca3af", fontSize: "14px", fontWeight: "500", marginBottom: "8px" }}>
            <span>Overall Progress</span>
            <span>{completionPercentage}%</span>
          </div>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "#f3f4f6", marginBottom: "12px" }}>
            {solvedCount} <span style={{ fontSize: "16px", color: "#6b7280", fontWeight: "500" }}>/ {totalCount}</span>
          </div>
          <div style={{ background: "rgba(255, 255, 255, 0.1)", borderRadius: "8px", height: "8px", overflow: "hidden" }}>
            <div
              style={{
                width: `${completionPercentage}%`,
                height: "100%",
                background: "linear-gradient(90deg, #10b981 0%, #3b82f6 100%)",
                borderRadius: "8px",
                transition: "width 0.5s ease"
              }}
            />
          </div>
        </div>

        {/* Difficulty Breakdown Card */}
        <div
          style={{
            background: "#1e293b",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            padding: "20px"
          }}
        >
          <div style={{ color: "#9ca3af", fontSize: "14px", fontWeight: "500", marginBottom: "12px" }}>Difficulty Breakdown</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ color: "#10b981", fontWeight: "600" }}>Easy</span>
                <span>{easySolved} / {easyTotal}</span>
              </div>
              <div style={{ background: "rgba(255, 255, 255, 0.08)", borderRadius: "4px", height: "6px" }}>
                <div style={{ width: `${easyTotal > 0 ? (easySolved / easyTotal) * 100 : 0}%`, height: "100%", background: "#10b981", borderRadius: "4px" }} />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ color: "#f59e0b", fontWeight: "600" }}>Medium</span>
                <span>{mediumSolved} / {mediumTotal}</span>
              </div>
              <div style={{ background: "rgba(255, 255, 255, 0.08)", borderRadius: "4px", height: "6px" }}>
                <div style={{ width: `${mediumTotal > 0 ? (mediumSolved / mediumTotal) * 100 : 0}%`, height: "100%", background: "#f59e0b", borderRadius: "4px" }} />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ color: "#ef4444", fontWeight: "600" }}>Hard</span>
                <span>{hardSolved} / {hardTotal}</span>
              </div>
              <div style={{ background: "rgba(255, 255, 255, 0.08)", borderRadius: "4px", height: "6px" }}>
                <div style={{ width: `${hardTotal > 0 ? (hardSolved / hardTotal) * 100 : 0}%`, height: "100%", background: "#ef4444", borderRadius: "4px" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Linked List Module Stats */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(30, 58, 138, 0.3) 100%)",
            border: "1px solid rgba(59, 130, 246, 0.3)",
            borderRadius: "14px",
            padding: "20px"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ color: "#93c5fd", fontSize: "14px", fontWeight: "600" }}>🔗 Linked List Focus</span>
            <span style={{ background: "#1e3a8a", color: "#60a5fa", padding: "2px 8px", borderRadius: "10px", fontSize: "11px", fontWeight: "700" }}>
              TOPIC PATH
            </span>
          </div>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "#ffffff", marginBottom: "8px" }}>
            {llSolvedCount} <span style={{ fontSize: "16px", color: "#93c5fd" }}>/ {llCount} Solved</span>
          </div>
          <p style={{ fontSize: "12px", color: "#94a3b8", margin: "0 0 12px 0" }}>
            Covers 30 classic & advanced LL problems: Reversal, Cycles, Merges, LRU/LFU Caches, and K-group operations.
          </p>
          <button
            onClick={() => setTopic("Linked List")}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "6px 14px",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            Practice Linked Lists →
          </button>
        </div>

        {/* User Rank & XP Card */}
        <div
          style={{
            background: "#1e293b",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#9ca3af", fontSize: "14px", fontWeight: "500", marginBottom: "8px" }}>
              <span>Streak & Level</span>
              <span style={{ color: "#f59e0b" }}>🔥 {streak} Days</span>
            </div>
            <div style={{ fontSize: "22px", fontWeight: "800", color: "#f3f4f6", marginBottom: "4px" }}>
              {rank}
            </div>
            <div style={{ fontSize: "13px", color: "#9ca3af" }}>
              {xp} XP Earned · {xp >= 100 ? "Max Rank Reached" : `${100 - xp} XP to next level`}
            </div>
          </div>
          <div style={{ marginTop: "12px" }}>
            <button
              onClick={() => setShowResetModal(true)}
              style={{
                background: "transparent",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                color: "#f87171",
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                cursor: "pointer"
              }}
            >
              🔄 Reset Progress
            </button>
          </div>
        </div>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div
        style={{
          background: "#1e293b",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "14px",
          padding: "20px",
          marginBottom: "24px"
        }}
      >
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
          {/* Search Input */}
          <div style={{ flex: "1 1 280px", position: "relative" }}>
            <input
              type="text"
              placeholder="🔍 Search problem title, topic, or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "10px",
                padding: "12px 16px",
                color: "white",
                fontSize: "14px",
                outline: "none"
              }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#9ca3af",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Difficulty Dropdown */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "13px", color: "#9ca3af", fontWeight: "500" }}>Difficulty:</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              style={{
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "8px",
                padding: "10px 14px",
                color: "white",
                fontSize: "14px",
                outline: "none",
                cursor: "pointer"
              }}
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Topic Select Dropdown */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "13px", color: "#9ca3af", fontWeight: "500" }}>Topic:</span>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              style={{
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "8px",
                padding: "10px 14px",
                color: "white",
                fontSize: "14px",
                outline: "none",
                cursor: "pointer"
              }}
            >
              <option value="All">All Topics ({[...new Set(questions.map((q) => q.topic).filter(Boolean))].length})</option>
              {[...new Set(questions.map((q) => q.topic).filter(Boolean))].sort().map((t) => (
                <option key={t} value={t}>
                  {t} ({questions.filter((q) => q.topic === t).length})
                </option>
              ))}
            </select>
          </div>

          {/* Company Select Dropdown */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "13px", color: "#9ca3af", fontWeight: "500" }}>Company:</span>
            <select
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              style={{
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "8px",
                padding: "10px 14px",
                color: "white",
                fontSize: "14px",
                outline: "none",
                cursor: "pointer"
              }}
            >
              <option value="All">All Companies</option>
              {featuredCompanies.filter((c) => c !== "All").map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Favorites Checkbox Toggle */}
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            style={{
              background: showFavorites ? "rgba(234, 179, 8, 0.2)" : "#0f172a",
              border: showFavorites ? "1px solid #eab308" : "1px solid rgba(255, 255, 255, 0.12)",
              color: showFavorites ? "#fde047" : "#9ca3af",
              padding: "10px 16px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            {showFavorites ? "⭐ Favorites Only" : "☆ Favorites"}
          </button>
        </div>
      </div>

      {/* PROBLEMS TABLE SECTION */}
      <div
        style={{
          background: "#1e293b",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.2)"
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            justify: "space-between",
            alignItems: "center"
          }}
        >
          <span style={{ fontSize: "14px", color: "#9ca3af", fontWeight: "600" }}>
            Showing {filteredQuestions.length > 0 ? startIdx + 1 : 0} - {Math.min(startIdx + perPage, filteredQuestions.length)} of {filteredQuestions.length} Problems
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#9ca3af" }}>
            <span>Per page:</span>
            <select
              value={perPage}
              onChange={(e) => setPerPage(Number(e.target.value))}
              style={{
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: "white",
                borderRadius: "6px",
                padding: "4px 8px"
              }}
            >
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "14px" }}>
            <thead>
              <tr style={{ background: "rgba(15, 23, 42, 0.6)", color: "#9ca3af", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                <th style={{ padding: "14px 20px", width: "50px" }}>Status</th>
                <th style={{ padding: "14px 12px", width: "40px" }}>Star</th>
                <th style={{ padding: "14px 16px", width: "60px" }}>#</th>
                <th style={{ padding: "14px 20px" }}>Title</th>
                <th style={{ padding: "14px 20px" }}>Topic</th>
                <th style={{ padding: "14px 20px" }}>Companies</th>
                <th style={{ padding: "14px 20px" }}>Difficulty</th>
                <th style={{ padding: "14px 20px", textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentQuestions.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", padding: "60px 20px", color: "#9ca3af" }}>
                    <div style={{ fontSize: "36px", marginBottom: "12px" }}>🔍</div>
                    <div style={{ fontSize: "18px", fontWeight: "600", color: "#e5e7eb" }}>No problems found</div>
                    <p style={{ margin: "4px 0 0 0", fontSize: "14px" }}>Try adjusting your search criteria or resetting filters.</p>
                  </td>
                </tr>
              ) : (
                currentQuestions.map((q) => {
                  const isSolved = solved.includes(q.id);
                  const isFav = favorites.includes(q.id);

                  return (
                    <tr
                      key={q.id}
                      style={{
                        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                        transition: "background 0.15s ease"
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      {/* Solved Status */}
                      <td style={{ padding: "16px 20px" }}>
                        {isSolved ? (
                          <span
                            title="Solved"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "22px",
                              height: "22px",
                              borderRadius: "50%",
                              background: "rgba(16, 185, 129, 0.2)",
                              color: "#10b981",
                              fontSize: "12px",
                              fontWeight: "bold"
                            }}
                          >
                            ✓
                          </span>
                        ) : (
                          <span
                            style={{
                              display: "inline-block",
                              width: "16px",
                              height: "16px",
                              borderRadius: "50%",
                              border: "2px solid rgba(255, 255, 255, 0.2)"
                            }}
                          />
                        )}
                      </td>

                      {/* Favorite Star */}
                      <td style={{ padding: "16px 12px" }}>
                        <span
                          onClick={(e) => toggleFavorite(q.id, e)}
                          style={{
                            cursor: "pointer",
                            fontSize: "18px",
                            color: isFav ? "#fde047" : "#4b5563",
                            transition: "color 0.15s"
                          }}
                        >
                          {isFav ? "★" : "☆"}
                        </span>
                      </td>

                      {/* ID */}
                      <td style={{ padding: "16px 16px", color: "#6b7280", fontWeight: "600" }}>{q.id}</td>

                      {/* Title */}
                      <td style={{ padding: "16px 20px", fontWeight: "600" }}>
                        <Link
                          to={`/coding/${q.id}`}
                          style={{
                            color: "#f3f4f6",
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px"
                          }}
                        >
                          <span style={{ transition: "color 0.15s" }}>{q.title}</span>
                        </Link>
                      </td>

                      {/* Topic Tag */}
                      <td style={{ padding: "16px 20px" }}>
                        <span
                          onClick={() => setTopic(q.topic)}
                          style={{
                            background: q.topic === "Linked List" ? "rgba(59, 130, 246, 0.2)" : "rgba(255, 255, 255, 0.06)",
                            color: q.topic === "Linked List" ? "#93c5fd" : "#d1d5db",
                            border: q.topic === "Linked List" ? "1px solid rgba(96, 165, 250, 0.3)" : "1px solid rgba(255, 255, 255, 0.08)",
                            padding: "4px 10px",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "500",
                            cursor: "pointer",
                            display: "inline-block"
                          }}
                        >
                          {q.topic}
                        </span>
                      </td>

                      {/* Company Badges */}
                      <td style={{ padding: "16px 20px" }}>
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                          {q.companies && q.companies.length > 0 ? (
                            q.companies.map((comp, idx) => (
                              <span
                                key={idx}
                                style={{
                                  background: "rgba(15, 23, 42, 0.8)",
                                  color: "#9ca3af",
                                  border: "1px solid rgba(255, 255, 255, 0.06)",
                                  padding: "2px 8px",
                                  borderRadius: "6px",
                                  fontSize: "11px"
                                }}
                              >
                                {comp}
                              </span>
                            ))
                          ) : (
                            <span style={{ color: "#4b5563", fontSize: "12px" }}>—</span>
                          )}
                        </div>
                      </td>

                      {/* Difficulty Badge */}
                      <td style={{ padding: "16px 20px" }}>
                        <span
                          style={{
                            padding: "4px 10px",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "700",
                            display: "inline-block",
                            background:
                              q.difficulty === "Easy"
                                ? "rgba(16, 185, 129, 0.15)"
                                : q.difficulty === "Medium"
                                ? "rgba(245, 158, 11, 0.15)"
                                : "rgba(239, 68, 68, 0.15)",
                            color:
                              q.difficulty === "Easy"
                                ? "#10b981"
                                : q.difficulty === "Medium"
                                ? "#f59e0b"
                                : "#ef4444",
                            border:
                              q.difficulty === "Easy"
                                ? "1px solid rgba(16, 185, 129, 0.3)"
                                : q.difficulty === "Medium"
                                ? "1px solid rgba(245, 158, 11, 0.3)"
                                : "1px solid rgba(239, 68, 68, 0.3)"
                          }}
                        >
                          {q.difficulty}
                        </span>
                      </td>

                      {/* Action Button */}
                      <td style={{ padding: "16px 20px", textAlign: "right" }}>
                        <Link
                          to={`/coding/${q.id}`}
                          style={{
                            background: isSolved ? "rgba(255, 255, 255, 0.08)" : "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                            color: isSolved ? "#d1d5db" : "white",
                            padding: "6px 14px",
                            borderRadius: "8px",
                            textDecoration: "none",
                            fontSize: "13px",
                            fontWeight: "600",
                            display: "inline-block"
                          }}
                        >
                          {isSolved ? "Review →" : "Solve →"}
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION CONTROLS */}
        <div
          style={{
            padding: "16px 24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            justify: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px"
          }}
        >
          <span style={{ fontSize: "14px", color: "#9ca3af" }}>
            Page <strong style={{ color: "white" }}>{page}</strong> of <strong style={{ color: "white" }}>{totalPages}</strong>
          </span>

          <div style={{ display: "flex", gap: "8px" }}>
            <button
              disabled={page === 1}
              onClick={() => setPage(1)}
              style={{
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: page === 1 ? "#4b5563" : "white",
                padding: "8px 12px",
                borderRadius: "8px",
                fontSize: "13px",
                cursor: page === 1 ? "not-allowed" : "pointer"
              }}
            >
              « First
            </button>
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              style={{
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: page === 1 ? "#4b5563" : "white",
                padding: "8px 16px",
                borderRadius: "8px",
                fontSize: "13px",
                cursor: page === 1 ? "not-allowed" : "pointer"
              }}
            >
              ‹ Prev
            </button>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              style={{
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: page === totalPages ? "#4b5563" : "white",
                padding: "8px 16px",
                borderRadius: "8px",
                fontSize: "13px",
                cursor: page === totalPages ? "not-allowed" : "pointer"
              }}
            >
              Next ›
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(totalPages)}
              style={{
                background: "#0f172a",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: page === totalPages ? "#4b5563" : "white",
                padding: "8px 12px",
                borderRadius: "8px",
                fontSize: "13px",
                cursor: page === totalPages ? "not-allowed" : "pointer"
              }}
            >
              Last »
            </button>
          </div>
        </div>
      </div>

      {/* RESET CONFIRMATION MODAL */}
      {showResetModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
          }}
        >
          <div
            style={{
              background: "#1e293b",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "16px",
              padding: "28px",
              maxWidth: "400px",
              width: "90%",
              textAlign: "center"
            }}
          >
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>⚠️</div>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "20px" }}>Reset All Progress?</h3>
            <p style={{ color: "#9ca3af", fontSize: "14px", margin: "0 0 20px 0" }}>
              This will clear all your solved problems, streak count, earned XP, and saved favorites. This action cannot be undone.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button
                onClick={() => setShowResetModal(false)}
                style={{
                  background: "#334155",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem("solved");
                  localStorage.removeItem("xp");
                  localStorage.removeItem("streak");
                  localStorage.removeItem("favorites");
                  window.location.reload();
                }}
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer"
                }}
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
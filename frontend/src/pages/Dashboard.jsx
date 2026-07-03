import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const cardStyle = {
    background: "#1e293b",
    padding: "30px",
    borderRadius: "10px",
    cursor: "pointer",
    textAlign: "center",
    width: "250px",
    transition: "0.3s",
  };

  return (
    <div
      style={{
        background: "#020d24",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
      }}
    >
      <h1>🚀 Placement Prep Dashboard</h1>

      <p>Welcome to your AI Placement Platform</p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {/* AI Copilot */}
        <div
          style={cardStyle}
          onClick={() => navigate("/copilot")}
        >
          🤖
          <h2>AI Copilot</h2>
        </div>

        {/* Resume Builder */}
        <div
          style={cardStyle}
          onClick={() => navigate("/resume-builder")}
        >
          📄
          <h2>Resume Builder</h2>
        </div>

        {/* ATS Checker */}
        <div
          style={cardStyle}
          onClick={() => navigate("/ats")}
        >
          📊
          <h2>ATS Checker</h2>
        </div>

        {/* Coding Practice */}
        <div
          style={cardStyle}
          onClick={() => navigate("/coding")}
        >
          💻
          <h2>Coding Practice</h2>
        </div>

        {/* Quiz */}
        <div
          style={cardStyle}
          onClick={() => navigate("/quiz")}
        >
          📝
          <h2>Quiz</h2>
        </div>

        {/* Mock Interview */}
        <div
          style={cardStyle}
          onClick={() => navigate("/mock")}
        >
          🎤
          <h2>Mock Interview</h2>
        </div>

        {/* Jobs */}
        <div
          style={cardStyle}
          onClick={() => navigate("/jobs")}
        >
          💼
          <h2>Jobs & Internships</h2>
        </div>

        {/* GitHub Analyzer */}
        <div
          style={cardStyle}
          onClick={() => navigate("/github")}
        >
          🐙
          <h2>GitHub Analyzer</h2>
        </div>



        {/* Leaderboard */}
        <div
          style={cardStyle}
          onClick={() => navigate("/leaderboard")}
        >
          🏆
          <h2>Leaderboard</h2>
        </div>

      
      </div>

      <button
        onClick={logout}
        style={{
          marginTop: "30px",
          padding: "12px 20px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}
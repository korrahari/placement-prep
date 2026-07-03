import React from "react";

export default function Profile() {

  const solved =
    JSON.parse(
      localStorage.getItem("solved")
    ) || [];

  const xp =
    Number(
      localStorage.getItem("xp")
    ) || 0;

  const streak =
    Number(
      localStorage.getItem("streak")
    ) || 0;

  const rank =
    xp >= 100
      ? "Coding Master"
      : xp >= 60
      ? "Advanced"
      : xp >= 30
      ? "Intermediate"
      : "Beginner";

  return (
    <div
      style={{
        padding: "30px",
        background: "#1e1e1e",
        color: "white",
        minHeight: "100vh"
      }}
    >
      <h1>👤 My Profile</h1>

      <div
        style={{
          background: "#222",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "500px"
        }}
      >
        <h2>Hari</h2>

        <p>🏆 Rank: {rank}</p>

        <p>⚡ XP: {xp}</p>

        <p>✅ Solved Problems: {solved.length}</p>

        <p>🔥 Streak: {streak} Days</p>
      </div>

      <br />

      <div
        style={{
          background: "#222",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "500px"
        }}
      >
        <h2>🏅 Badges</h2>

        {solved.length >= 1 && <p>🥉 First Solve</p>}
        {solved.length >= 5 && <p>🥈 Problem Solver</p>}
        {solved.length >= 8 && <p>🥇 Coding Master</p>}
        {xp >= 100 && <p>🚀 Legend</p>}
      </div>
    </div>
  );
}
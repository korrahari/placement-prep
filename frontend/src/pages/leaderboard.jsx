import React from "react";
import { Link } from "react-router-dom";

export default function Leaderboard() {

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
      ? "🚀 Coding Master"
      : xp >= 60
      ? "🔥 Advanced"
      : xp >= 30
      ? "⭐ Intermediate"
      : "🌱 Beginner";

  const users = [
    {
      name: "You",
      solved: solved.length,
      xp: xp
    },
    {
      name: "Alex",
      solved: 6,
      xp: 60
    },
    {
      name: "John",
      solved: 4,
      xp: 40
    },
    {
      name: "David",
      solved: 2,
      xp: 20
    }
  ];

  users.sort((a, b) => b.xp - a.xp);

  return (
    <div
      style={{
        padding: "30px",
        background: "#1e1e1e",
        minHeight: "100vh",
        color: "white"
      }}
    >

      <Link
        to="/coding"
        style={{
          color: "#00ff99",
          textDecoration: "none",
          fontSize: "18px"
        }}
      >
        ⬅ Back to Coding Practice
      </Link>

      <h1 style={{ marginTop: "20px" }}>
        🏆 Leaderboard
      </h1>

      {/* Your Profile */}

      <div
        style={{
          background: "#222",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "20px",
          marginBottom: "30px"
        }}
      >
        <h2>👤 Your Profile</h2>

        <p>🏆 Rank: {rank}</p>

        <p>✅ Solved: {solved.length}</p>

        <p>⚡ XP: {xp}</p>

        <p>🔥 Streak: {streak} Days</p>
      </div>

      {/* Top 3 */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap"
        }}
      >
        {users.slice(0, 3).map((user, index) => (
          <div
            key={index}
            style={{
              background: "#222",
              padding: "20px",
              borderRadius: "10px",
              minWidth: "180px",
              textAlign: "center"
            }}
          >
            <h2>
              {index === 0
                ? "🥇"
                : index === 1
                ? "🥈"
                : "🥉"}
            </h2>

            <h3>{user.name}</h3>

            <p>{user.solved} Solved</p>

            <p>{user.xp} XP</p>
          </div>
        ))}
      </div>

      {/* Full Leaderboard */}

      <table
        width="100%"
        cellPadding="12"
        style={{
          borderCollapse: "collapse"
        }}
      >
        <thead>
          <tr
            style={{
              background: "#333"
            }}
          >
            <th>#</th>
            <th>Name</th>
            <th>Solved</th>
            <th>XP</th>
            <th>Badge</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr
              key={index}
              style={{
                borderBottom: "1px solid #444"
              }}
            >
              <td>
                {index === 0
                  ? "🥇"
                  : index === 1
                  ? "🥈"
                  : index === 2
                  ? "🥉"
                  : index + 1}
              </td>

              <td>{user.name}</td>

              <td>{user.solved}</td>

              <td>{user.xp}</td>

              <td>
                {user.xp >= 100
                  ? "🚀 Coding Master"
                  : user.xp >= 60
                  ? "🔥 Advanced"
                  : user.xp >= 30
                  ? "⭐ Intermediate"
                  : "🌱 Beginner"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Activity */}

      <div
        style={{
          background: "#222",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "30px"
        }}
      >
        <h2>📈 Recent Activity</h2>

        <p>✅ You solved {solved.length} problems</p>

        <p>⚡ You earned {xp} XP</p>

        <p>🔥 Current streak: {streak} Days</p>

        <p>✅ Alex solved Merge Intervals</p>

        <p>✅ John solved Binary Search</p>

        <p>✅ David solved Valid Parentheses</p>
      </div>

    </div>
  );
}
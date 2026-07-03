import React from "react";

export default function ContestHistory() {

  const contests =
    JSON.parse(localStorage.getItem("contestHistory")) || [];

  return (
    <div
      style={{
        padding: "30px",
        background: "#1e1e1e",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1>📜 Contest History</h1>

      {contests.length === 0 ? (
        <h2>No Contests Attempted Yet</h2>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
            background: "#2b2b2b",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#444",
              }}
            >
              <th style={{ padding: "12px" }}>ID</th>
              <th>Contest</th>
              <th>Date</th>
              <th>Score</th>
              <th>XP Earned</th>
            </tr>
          </thead>

          <tbody>
            {contests.map((contest, index) => (
              <tr
                key={index}
                style={{
                  textAlign: "center",
                  borderBottom: "1px solid #555",
                }}
              >
                <td style={{ padding: "12px" }}>
                  {index + 1}
                </td>

                <td>{contest.contest}</td>

                <td>{contest.date}</td>

                <td>{contest.score}</td>

                <td>+{contest.xp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
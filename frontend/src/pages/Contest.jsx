import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Contest() {
  const [time, setTime] = useState(3600);
  const [submitted, setSubmitted] = useState(false);

  const [contestHistory, setContestHistory] = useState(
    JSON.parse(localStorage.getItem("contestHistory")) || []
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setSubmitted(true);
          alert("⏰ Contest Ended");
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  const problems = [
    {
      id: 1,
      name: "Two Sum",
    },
    {
      id: 2,
      name: "Merge Intervals",
    },
    {
      id: 3,
      name: "LRU Cache",
    },
  ];

  const submitContest = () => {
    if (submitted) return;

    const xp = Number(localStorage.getItem("xp")) || 0;

    localStorage.setItem("xp", xp + 30);

    const newContest = {
      contest: "Weekly Contest",
      date: new Date().toLocaleDateString(),
      score: 300,
      xp: 30,
    };

    const updatedHistory = [...contestHistory, newContest];

    localStorage.setItem(
      "contestHistory",
      JSON.stringify(updatedHistory)
    );

    setContestHistory(updatedHistory);

    setSubmitted(true);

    alert("🏆 Contest Submitted! +30 XP");
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#1e1e1e",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1>🏆 Weekly Contest</h1>

      <h2>⏰ {formatTime(time)}</h2>

      <hr />

      <h2>Problems</h2>

      {problems.map((problem) => (
        <Link
          key={problem.id}
          to={`/coding/${problem.id}`}
          style={{
            display: "block",
            background: "#2b2b2b",
            color: "white",
            textDecoration: "none",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "12px",
          }}
        >
          {problem.id}. {problem.name}
        </Link>
      ))}

      <button
        onClick={submitContest}
        disabled={submitted}
        style={{
          padding: "12px 25px",
          background: submitted ? "#777" : "#28a745",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: submitted ? "not-allowed" : "pointer",
          marginTop: "20px",
        }}
      >
        {submitted ? "Contest Submitted" : "Submit Contest"}
      </button>

      <hr
        style={{
          marginTop: "30px",
          marginBottom: "20px",
        }}
      />

      <h2>📜 Contest History</h2>

      {contestHistory.length === 0 ? (
        <p>No contests attempted yet.</p>
      ) : (
        contestHistory.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#333",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "15px",
            }}
          >
            <h3>{item.contest}</h3>

            <p>📅 Date : {item.date}</p>

            <p>🏅 Score : {item.score}</p>

            <p>⭐ XP Earned : +{item.xp}</p>
          </div>
        ))
      )}
    </div>
  );
}
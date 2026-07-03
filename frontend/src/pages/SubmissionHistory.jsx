import React from "react";
import { Link } from "react-router-dom";

export default function SubmissionHistory() {

  const history =
    JSON.parse(
      localStorage.getItem(
        "submissionHistory"
      )
    ) || [];

  return (
    <div
      style={{
        padding: "30px",
        background: "#1e1e1e",
        color: "white",
        minHeight: "100vh"
      }}
    >
      <Link
        to="/coding"
        style={{
          color: "#00ff99",
          textDecoration: "none"
        }}
      >
        ⬅ Back
      </Link>

      <h1>📜 Submission History</h1>

      {history.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#222",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px"
            }}
          >
            <h3>{item.title}</h3>

            <p>
              Status: {item.status}
            </p>

            <p>
              Date: {item.date}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
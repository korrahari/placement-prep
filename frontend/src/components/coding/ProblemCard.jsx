import React from "react";

export default function ProblemCard({ problem }) {
  if (!problem) return null;

  const difficultyColor = {
    Easy: "#00c853",
    Medium: "#ff9800",
    Hard: "#f44336",
  };

  return (
    <div
      style={{
        background: "#1f2937",
        padding: "20px",
        borderRadius: "10px",
        color: "white",
        marginBottom: "20px",
      }}
    >
      <h1>{problem.title}</h1>

      <span
        style={{
          background: difficultyColor[problem.difficulty],
          padding: "5px 12px",
          borderRadius: "20px",
          fontWeight: "bold",
        }}
      >
        {problem.difficulty}
      </span>

      <hr style={{ margin: "20px 0" }} />

      <h3>Description</h3>

      <p>{problem.description}</p>

      <h3>Example</h3>

      <pre
        style={{
          background: "#111827",
          padding: "15px",
          borderRadius: "8px",
        }}
      >
        {problem.example}
      </pre>

      <h3>Constraints</h3>

      <p>{problem.constraints}</p>
    </div>
  );
}
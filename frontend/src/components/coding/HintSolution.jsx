import React, { useState } from "react";

export default function HintSolution({ hint, solution }) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div
      style={{
        marginTop: "20px",
        background: "#1f2937",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <button
        onClick={() => setShowHint(!showHint)}
        style={{
          marginRight: "10px",
          padding: "10px 20px",
          background: "#f59e0b",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        💡 Hint
      </button>

      <button
        onClick={() => setShowSolution(!showSolution)}
        style={{
          padding: "10px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        📖 Solution
      </button>

      {showHint && (
        <div
          style={{
            marginTop: "20px",
            background: "#111827",
            padding: "15px",
            borderRadius: "8px",
            color: "white",
          }}
        >
          {hint || "💡 Analyze optimal time/space complexity. Consider standard data structures (Hash Map, Two Pointers, Binary Search, Sliding Window, Trees, or Graphs) for an efficient solution."}
        </div>
      )}

      {showSolution && (
        <pre
          style={{
            marginTop: "20px",
            background: "#111827",
            padding: "15px",
            borderRadius: "8px",
            color: "#22c55e",
            overflowX: "auto",
          }}
        >
          {solution || "// Solution Approach:\n// 1. Parse inputs and handle edge cases.\n// 2. Apply target algorithm logic for optimal runtime complexity.\n// 3. Return output meeting constraints."}
        </pre>
      )}
    </div>
  );
}
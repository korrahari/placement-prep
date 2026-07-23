import React from "react";

export default function ProblemCard({ problem }) {
  if (!problem) return null;

  const difficultyStyle = {
    Easy: { bg: "rgba(16, 185, 129, 0.15)", text: "#10b981", border: "rgba(16, 185, 129, 0.3)" },
    Medium: { bg: "rgba(245, 158, 11, 0.15)", text: "#f59e0b", border: "rgba(245, 158, 11, 0.3)" },
    Hard: { bg: "rgba(239, 68, 68, 0.15)", text: "#ef4444", border: "rgba(239, 68, 68, 0.3)" }
  };

  const diff = difficultyStyle[problem.difficulty] || difficultyStyle.Easy;

  return (
    <div
      style={{
        background: "#1e293b",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        borderRadius: "14px",
        padding: "24px",
        color: "#f3f4f6",
        marginBottom: "20px",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
      }}
    >
      {/* Title & Metadata Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: "700", margin: "0 0 10px 0", color: "#ffffff" }}>
            {problem.id}. {problem.title}
          </h1>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <span
              style={{
                background: diff.bg,
                color: diff.text,
                border: `1px solid ${diff.border}`,
                padding: "4px 12px",
                borderRadius: "12px",
                fontSize: "12px",
                fontWeight: "700"
              }}
            >
              {problem.difficulty}
            </span>

            {problem.topic && (
              <span
                style={{
                  background: problem.topic === "Linked List" ? "rgba(59, 130, 246, 0.2)" : "rgba(255, 255, 255, 0.06)",
                  color: problem.topic === "Linked List" ? "#93c5fd" : "#d1d5db",
                  border: problem.topic === "Linked List" ? "1px solid rgba(96, 165, 250, 0.3)" : "1px solid rgba(255, 255, 255, 0.08)",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "500"
                }}
              >
                {problem.topic}
              </span>
            )}
          </div>
        </div>

        {/* Company Tags */}
        {problem.companies && problem.companies.length > 0 && (
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", maxWidth: "240px" }}>
            {problem.companies.map((comp, idx) => (
              <span
                key={idx}
                style={{
                  background: "rgba(15, 23, 42, 0.8)",
                  color: "#9ca3af",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  padding: "3px 8px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: "500"
                }}
              >
                🏢 {comp}
              </span>
            ))}
          </div>
        )}
      </div>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255, 255, 255, 0.08)", margin: "16px 0 20px 0" }} />

      {/* Description */}
      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#93c5fd", margin: "0 0 8px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
          Problem Description
        </h3>
        <p style={{ lineHeight: "1.6", color: "#e2e8f0", fontSize: "14px", margin: 0, whiteSpace: "pre-line" }}>
          {problem.description}
        </p>
      </div>

      {/* Example */}
      {problem.example && (
        <div style={{ marginBottom: "20px" }}>
          <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#93c5fd", margin: "0 0 8px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Example
          </h3>
          <pre
            style={{
              background: "#0f172a",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              padding: "14px 16px",
              borderRadius: "10px",
              color: "#38bdf8",
              fontFamily: "monospace",
              fontSize: "13px",
              margin: 0,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word"
            }}
          >
            {problem.example}
          </pre>
        </div>
      )}

      {/* Sample Input / Output if defined */}
      {(problem.sampleInput || problem.expectedOutput) && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "20px" }}>
          {problem.sampleInput && (
            <div>
              <div style={{ fontSize: "12px", color: "#9ca3af", fontWeight: "600", marginBottom: "4px" }}>SAMPLE STDIN INPUT</div>
              <pre
                style={{
                  background: "#0f172a",
                  padding: "10px",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                  fontSize: "12px",
                  margin: 0,
                  border: "1px solid rgba(255, 255, 255, 0.06)"
                }}
              >
                {problem.sampleInput}
              </pre>
            </div>
          )}
          {problem.expectedOutput && (
            <div>
              <div style={{ fontSize: "12px", color: "#9ca3af", fontWeight: "600", marginBottom: "4px" }}>EXPECTED STDOUT</div>
              <pre
                style={{
                  background: "#0f172a",
                  padding: "10px",
                  borderRadius: "8px",
                  color: "#4ade80",
                  fontSize: "12px",
                  margin: 0,
                  border: "1px solid rgba(255, 255, 255, 0.06)"
                }}
              >
                {problem.expectedOutput}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Constraints */}
      {problem.constraints && (
        <div>
          <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#93c5fd", margin: "0 0 8px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Constraints
          </h3>
          <div
            style={{
              background: "rgba(15, 23, 42, 0.5)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              padding: "12px 16px",
              borderRadius: "10px",
              color: "#cbd5e1",
              fontSize: "13px",
              fontFamily: "monospace",
              whiteSpace: "pre-line"
            }}
          >
            {problem.constraints}
          </div>
        </div>
      )}
    </div>
  );
}
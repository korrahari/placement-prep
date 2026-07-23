import React from "react";
import { Link } from "react-router-dom";

export default function NavigationButtons({
  id,
  totalQuestions,
}) {
  const currentId = Number(id);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "24px",
        paddingTop: "16px",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {currentId > 1 ? (
        <Link
          to={`/coding/${currentId - 1}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 16px",
            background: "#1e293b",
            color: "#38bdf8",
            border: "1px solid rgba(56, 189, 248, 0.2)",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px",
            transition: "all 0.2s ease"
          }}
        >
          ⬅ Previous Problem
        </Link>
      ) : (
        <div />
      )}

      {currentId < totalQuestions ? (
        <Link
          to={`/coding/${currentId + 1}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 16px",
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            color: "#ffffff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px",
            boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)",
            transition: "all 0.2s ease"
          }}
        >
          Next Problem ➜
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
import React from "react";

export default function OutputConsole({
  customInput,
  setCustomInput,
  output,
  loading,
  passed
}) {
  return (
    <div
      style={{
        marginTop: "20px",
        background: "#1f2937",
        padding: "20px",
        borderRadius: "10px",
        color: "white"
      }}
    >
      <h2>Console</h2>

      <h3>Custom Input</h3>

      <textarea
        rows="5"
        value={customInput}
        onChange={(e) =>
          setCustomInput(e.target.value)
        }
        placeholder="Enter custom input..."
        style={{
          width: "100%",
          background: "#111827",
          color: "white",
          border: "1px solid #444",
          padding: "10px",
          borderRadius: "8px",
          resize: "vertical"
        }}
      />

      <br />
      <br />

      <h3>Output</h3>

      <div
        style={{
          minHeight: "120px",
          background: "#111827",
          border: "1px solid #444",
          borderRadius: "8px",
          padding: "15px",
          whiteSpace: "pre-wrap",
          overflowX: "auto"
        }}
      >
        {loading ? (
          <p>⏳ Running...</p>
        ) : (
          output || "Run your code to see the output..."
        )}
      </div>

      <br />

      {passed === true && (
        <div
          style={{
            background: "#14532d",
            color: "#22c55e",
            padding: "12px",
            borderRadius: "8px",
            fontWeight: "bold"
          }}
        >
          ✅ Accepted
        </div>
      )}

      {passed === false && (
        <div
          style={{
            background: "#450a0a",
            color: "#ef4444",
            padding: "12px",
            borderRadius: "8px",
            fontWeight: "bold"
          }}
        >
          ❌ Wrong Answer
        </div>
      )}
    </div>
  );
}
import React from "react";

export default function OutputConsole({
  customInput,
  setCustomInput,
  output,
  loading,
  passed,
  execTime,
  expectedOutput
}) {
  return (
    <div
      style={{
        marginTop: "20px",
        background: "#1e293b",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        borderRadius: "14px",
        padding: "20px",
        color: "#f3f4f6"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "700", color: "#ffffff" }}>
          💻 Test Result Console
        </h3>

        {passed === true && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "12px", color: "#9ca3af" }}>Runtime: {execTime || "0.02s"}</span>
            <span
              style={{
                background: "rgba(16, 185, 129, 0.2)",
                color: "#10b981",
                border: "1px solid rgba(16, 185, 129, 0.4)",
                padding: "4px 12px",
                borderRadius: "12px",
                fontWeight: "700",
                fontSize: "13px"
              }}
            >
              ✓ Accepted
            </span>
          </div>
        )}

        {passed === false && (
          <span
            style={{
              background: "rgba(239, 68, 68, 0.2)",
              color: "#ef4444",
              border: "1px solid rgba(239, 68, 68, 0.4)",
              padding: "4px 12px",
              borderRadius: "12px",
              fontWeight: "700",
              fontSize: "13px"
            }}
          >
            ✕ Wrong Answer
          </span>
        )}
      </div>

      {/* CUSTOM STDIN INPUT */}
      <div style={{ marginBottom: "16px" }}>
        <div style={{ fontSize: "12px", fontWeight: "600", color: "#9ca3af", marginBottom: "6px" }}>
          TESTCASE STDIN INPUT
        </div>
        <textarea
          rows="3"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Enter custom stdin test input..."
          style={{
            width: "100%",
            background: "#0f172a",
            color: "#e2e8f0",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            padding: "10px 12px",
            borderRadius: "8px",
            fontSize: "13px",
            fontFamily: "monospace",
            resize: "vertical",
            outline: "none"
          }}
        />
      </div>

      {/* OUTPUT WINDOW */}
      <div>
        <div style={{ fontSize: "12px", fontWeight: "600", color: "#9ca3af", marginBottom: "6px" }}>
          CODE STDOUT OUTPUT
        </div>
        <div
          style={{
            minHeight: "75px",
            background: "#0f172a",
            border: `1px solid ${passed === true ? "rgba(34, 197, 94, 0.3)" : passed === false ? "rgba(239, 68, 68, 0.3)" : "rgba(255, 255, 255, 0.12)"}`,
            borderRadius: "8px",
            padding: "14px",
            fontFamily: "monospace",
            fontSize: "13px",
            color: passed === true ? "#4ade80" : passed === false ? "#f87171" : "#e2e8f0",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word"
          }}
        >
          {loading ? (
            <div style={{ color: "#60a5fa", display: "flex", alignItems: "center", gap: "8px" }}>
              <span>⚡ Executing code & testing testcases...</span>
            </div>
          ) : (
            output || "Click '▶ Run Code' to execute your solution against test cases."
          )}
        </div>
      </div>

      {/* EXPECTED OUTPUT COMPARISON */}
      {expectedOutput && passed !== null && !loading && (
        <div
          style={{
            marginTop: "14px",
            padding: "12px 14px",
            background: passed === true ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)",
            border: `1px solid ${passed === true ? "rgba(16, 185, 129, 0.3)" : "rgba(239, 68, 68, 0.3)"}`,
            borderRadius: "8px",
            fontSize: "13px"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>
              <span style={{ color: "#9ca3af", fontWeight: "600" }}>Expected Output: </span>
              <code style={{ color: "#4ade80", background: "#0f172a", padding: "3px 8px", borderRadius: "4px", fontWeight: "700" }}>
                {expectedOutput}
              </code>
            </span>

            {passed === false && (
              <span style={{ color: "#ef4444", fontWeight: "600", fontSize: "12px" }}>
                ✕ Output mismatch
              </span>
            )}
            {passed === true && (
              <span style={{ color: "#22c55e", fontWeight: "600", fontSize: "12px" }}>
                ✓ Output matched!
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
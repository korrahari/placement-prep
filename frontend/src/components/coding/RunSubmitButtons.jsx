import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../services/api";
import codingQuestions from "../../data/codingQuestions";
import { getUserItem, setUserItem } from "../../utils/userStorage";

export default function RunSubmitButtons({
  code,
  language,
  customInput,
  expectedOutput,
  setOutput,
  setLoading,
  setPassed,
  setExecTime,
  passed,
  problem,
}) {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const languageMap = {
    javascript: 63,
    java: 62,
    python: 71,
    cpp: 54,
  };

  const totalQuestions = codingQuestions ? codingQuestions.length : 100;
  const currentId = Number(problem?.id || 1);

  const runCode = async () => {
    setErrorMessage("");
    if (!code || !code.trim()) {
      setOutput("❌ Please write your code in the editor before running.");
      setPassed(false);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/code/run`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source_code: code,
          language_id: languageMap[language] || 71,
          stdin: customInput || problem?.sampleInput || "",
          expected_output: expectedOutput || problem?.expectedOutput || "",
          problem_title: problem?.title || ""
        }),
      });

      const data = await res.json();

      const result = data.stdout || data.stderr || data.error || "No Output";
      setOutput(result);
      if (setExecTime) setExecTime(data.time || "0.02s");

      if (data.passed === true) {
        setPassed(true);
      } else {
        setPassed(false);
      }
    } catch (err) {
      setOutput("❌ Error connecting to code execution server.");
      setPassed(false);
    }

    setLoading(false);
  };

  const submitSolution = () => {
    if (passed !== true) {
      setErrorMessage("⚠️ Please run your code and pass testcases first before submitting!");
      return;
    }

    setErrorMessage("");

    const solved = getUserItem("solved", []);

    if (!solved.includes(problem.id)) {
      solved.push(problem.id);
      setUserItem("solved", solved);

      const xp = Number(getUserItem("xp", 0)) || 0;
      setUserItem("xp", xp + 10);

      const streak = Number(getUserItem("streak", 0)) || 0;
      if (streak === 0) setUserItem("streak", 1);

      const history = getUserItem("submissionHistory", []);
      history.push({
        id: problem.id,
        title: problem.title,
        difficulty: problem.difficulty,
        topic: problem.topic,
        status: "Accepted",
        date: new Date().toLocaleString(),
      });
      setUserItem("submissionHistory", history);
    }

    setShowModal(true);
  };

  return (
    <div style={{ marginTop: "16px" }}>
      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <button
          onClick={runCode}
          style={{
            padding: "10px 24px",
            background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "700",
            fontSize: "14px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 12px rgba(22, 163, 74, 0.3)"
          }}
        >
          ▶ Run Code
        </button>

        <button
          disabled={passed !== true}
          onClick={submitSolution}
          style={{
            padding: "10px 24px",
            background: passed === true
              ? "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
              : "#334155",
            color: passed === true ? "white" : "#94a3b8",
            border: "none",
            borderRadius: "8px",
            fontWeight: "700",
            fontSize: "14px",
            cursor: passed === true ? "pointer" : "not-allowed",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: passed === true ? "0 4px 12px rgba(37, 99, 235, 0.3)" : "none",
            transition: "all 0.2s"
          }}
        >
          ✅ Submit Solution
        </button>
      </div>

      {errorMessage && (
        <div style={{ marginTop: "10px", color: "#f87171", fontSize: "13px", fontWeight: "600" }}>
          {errorMessage}
        </div>
      )}

      {/* SUBMISSION SUCCESS MODAL WITH PREVIOUS & NEXT NAVIGATION */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            backdropFilter: "blur(4px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div
            style={{
              background: "#1e293b",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              borderRadius: "16px",
              padding: "32px",
              maxWidth: "480px",
              width: "90%",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
              color: "#f8fafc",
              textAlign: "center"
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🎉</div>
            <h2 style={{ margin: "0 0 8px 0", color: "#22c55e", fontSize: "24px" }}>
              Accepted!
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "14px", margin: "0 0 20px 0" }}>
              Solution verified and marked as solved for <strong style={{ color: "#fff" }}>{problem.title}</strong>!
            </p>

            <div
              style={{
                background: "#0f172a",
                padding: "16px",
                borderRadius: "12px",
                display: "flex",
                justifyContent: "space-around",
                marginBottom: "24px"
              }}
            >
              <div>
                <span style={{ fontSize: "12px", color: "#94a3b8", display: "block" }}>Reward</span>
                <strong style={{ fontSize: "18px", color: "#eab308" }}>+10 XP</strong>
              </div>
              <div>
                <span style={{ fontSize: "12px", color: "#94a3b8", display: "block" }}>Status</span>
                <strong style={{ fontSize: "18px", color: "#22c55e" }}>✓ Solved</strong>
              </div>
            </div>

            {/* NAVIGATION BUTTONS IN MODAL */}
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginBottom: "16px" }}>
              <button
                disabled={currentId <= 1}
                onClick={() => {
                  setShowModal(false);
                  navigate(`/coding/${currentId - 1}`);
                }}
                style={{
                  flex: 1,
                  padding: "10px 16px",
                  background: currentId > 1 ? "#334155" : "#1e293b",
                  color: currentId > 1 ? "#38bdf8" : "#64748b",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: currentId > 1 ? "pointer" : "not-allowed"
                }}
              >
                ⬅ Previous Problem
              </button>

              <button
                disabled={currentId >= totalQuestions}
                onClick={() => {
                  setShowModal(false);
                  navigate(`/coding/${currentId + 1}`);
                }}
                style={{
                  flex: 1,
                  padding: "10px 16px",
                  background: currentId < totalQuestions ? "linear-gradient(135deg, #16a34a 0%, #15803d 100%)" : "#1e293b",
                  color: currentId < totalQuestions ? "white" : "#64748b",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: currentId < totalQuestions ? "pointer" : "not-allowed"
                }}
              >
                Next Problem ➜
              </button>
            </div>

            <button
              onClick={() => setShowModal(false)}
              style={{
                background: "transparent",
                color: "#94a3b8",
                border: "none",
                fontSize: "13px",
                cursor: "pointer",
                textDecoration: "underline"
              }}
            >
              Stay on this problem
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
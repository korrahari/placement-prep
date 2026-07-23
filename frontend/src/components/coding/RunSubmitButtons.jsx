import React from "react";
import { API_BASE_URL } from "../../services/api";

export default function RunSubmitButtons({
  code,
  language,
  customInput,
  expectedOutput,
  setOutput,
  setLoading,
  setPassed,
  passed,
  problem,
}) {
  const languageMap = {
    java: 62,
    python: 71,
    cpp: 54,
  };

  // =====================
  // RUN CODE
  // =====================
  const runCode = async () => {
    if (!code.trim()) {
      setOutput("❌ Please write your code first.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/code/run`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            source_code: code,
            language_id: languageMap[language],
            stdin: customInput,
          }),
        }
      );

      const data = await res.json();

      const result =
        data.stdout ||
        data.stderr ||
        data.compile_output ||
        "No Output";

      setOutput(result);

      if (
        data.stdout &&
        data.stdout.trim() === expectedOutput.trim()
      ) {
        setPassed(true);
      } else {
        setPassed(false);
      }
    } catch (err) {
      setOutput("❌ Error running code");
      setPassed(false);
    }

    setLoading(false);
  };

  // =====================
  // SUBMIT
  // =====================
  const submitSolution = () => {
    if (!passed) {
      alert("Run and pass all test cases first.");
      return;
    }

    const solved =
      JSON.parse(localStorage.getItem("solved")) || [];

    if (!solved.includes(problem.id)) {
      solved.push(problem.id);

      localStorage.setItem(
        "solved",
        JSON.stringify(solved)
      );

      const xp =
        Number(localStorage.getItem("xp")) || 0;

      localStorage.setItem(
        "xp",
        xp + 10
      );

      const history =
        JSON.parse(
          localStorage.getItem(
            "submissionHistory"
          )
        ) || [];

      history.push({
        title: problem.title,
        difficulty: problem.difficulty,
        status: "Accepted",
        date: new Date().toLocaleString(),
      });

      localStorage.setItem(
        "submissionHistory",
        JSON.stringify(history)
      );
    }

    alert("🎉 Accepted!");
  };

  return (
    <div
      style={{
        marginTop: "20px",
        display: "flex",
        gap: "15px",
      }}
    >
      <button
        onClick={runCode}
        style={{
          padding: "12px 25px",
          background: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        ▶ Run
      </button>

      <button
        disabled={!passed}
        onClick={submitSolution}
        style={{
          padding: "12px 25px",
          background: passed
            ? "#2563eb"
            : "#555",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: passed
            ? "pointer"
            : "not-allowed",
          opacity: passed ? 1 : 0.6,
        }}
      >
        ✅ Submit
      </button>
    </div>
  );
}
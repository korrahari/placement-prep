import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import codingQuestions from "../data/codingQuestions";

import ProblemCard from "../components/coding/ProblemCard";
import CodeEditor from "../components/coding/CodeEditor";
import OutputConsole from "../components/coding/OutputConsole";
import RunSubmitButtons from "../components/coding/RunSubmitButtons";
import HintSolution from "../components/coding/HintSolution";
import NavigationButtons from "../components/coding/NavigationButtons";

export default function ProblemDetail() {
  const { id } = useParams();

  const problem = codingQuestions.find((q) => q.id === Number(id));

  if (!problem) {
    return (
      <div style={{ padding: "40px", color: "white", textAlign: "center" }}>
        <h1>Problem Not Found</h1>
      </div>
    );
  }

  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState("");
  const [customInput, setCustomInput] = useState(problem.sampleInput || "");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [passed, setPassed] = useState(null);
  const [execTime, setExecTime] = useState("");

  useEffect(() => {
    if (problem) {
      setCustomInput(problem.sampleInput || "");
      setPassed(null);
      setOutput("");
    }
  }, [id, problem]);

  return (
    <div
      style={{
        display: "flex",
        background: "#0b0f19",
        minHeight: "100vh",
        color: "#f3f4f6",
        fontFamily: "'Inter', system-ui, sans-serif"
      }}
    >
      {/* LEFT PANEL: Problem Card & Hints */}
      <div
        style={{
          width: "48%",
          padding: "24px",
          overflowY: "auto",
          maxHeight: "100vh",
          borderRight: "1px solid rgba(255, 255, 255, 0.08)"
        }}
      >
        <ProblemCard problem={problem} />
        <HintSolution hint={problem.hint} solution={problem.solution} />
        <NavigationButtons id={Number(id)} totalQuestions={codingQuestions.length} />
      </div>

      {/* RIGHT PANEL: Code Editor & Console */}
      <div
        style={{
          width: "52%",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          maxHeight: "100vh",
          overflowY: "auto"
        }}
      >
        <CodeEditor
          language={language}
          setLanguage={setLanguage}
          code={code}
          setCode={setCode}
          problemId={problem.id}
          problem={problem}
        />

        <RunSubmitButtons
          code={code}
          language={language}
          customInput={customInput}
          expectedOutput={problem.expectedOutput || ""}
          setOutput={setOutput}
          setLoading={setLoading}
          setPassed={setPassed}
          setExecTime={setExecTime}
          passed={passed}
          problem={problem}
        />

        <OutputConsole
          customInput={customInput}
          setCustomInput={setCustomInput}
          output={output}
          loading={loading}
          passed={passed}
          execTime={execTime}
          expectedOutput={problem.expectedOutput || ""}
        />

        <NavigationButtons id={Number(id)} totalQuestions={codingQuestions.length} />
      </div>
    </div>
  );
}
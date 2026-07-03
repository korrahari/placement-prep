import React, { useState } from "react";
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

  const problem = codingQuestions.find(
    (q) => q.id === Number(id)
  );

  if (!problem) {
    return <h1>Problem Not Found</h1>;
  }

  const [language, setLanguage] =
    useState("java");

  const [code, setCode] =
    useState("");

  const [customInput, setCustomInput] =
    useState(
      problem.sampleInput || ""
    );

  const [output, setOutput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [passed, setPassed] =
    useState(false);

  return (

    <div
      style={{
        display: "flex",
        background: "#111827",
        minHeight: "100vh",
        color: "white"
      }}
    >

      {/* LEFT */}

      <div
        style={{
          width: "45%",
          padding: "20px",
          overflowY: "auto",
          borderRight: "1px solid #333"
        }}
      >

        <ProblemCard
          problem={problem}
        />

        <HintSolution
          hint={problem.hint}
          solution={problem.solution}
        />

        <NavigationButtons
          id={Number(id)}
          totalQuestions={
            codingQuestions.length
          }
        />

      </div>

      {/* RIGHT */}

      <div
        style={{
          width: "55%",
          padding: "20px"
        }}
      >

        <CodeEditor
          language={language}
          setLanguage={setLanguage}
          code={code}
          setCode={setCode}
          problemId={problem.id}
        />

        <RunSubmitButtons
          code={code}
          language={language}
          customInput={customInput}
          expectedOutput={
            problem.expectedOutput || ""
          }
          setOutput={setOutput}
          setLoading={setLoading}
          setPassed={setPassed}
          passed={passed}
          problem={problem}
        />

        <OutputConsole
          customInput={customInput}
          setCustomInput={
            setCustomInput
          }
          output={output}
          loading={loading}
          passed={passed}
        />

      </div>

    </div>

  );

}
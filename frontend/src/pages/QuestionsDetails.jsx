import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import codingQuestions from "../data/codingQuestions";

export default function QuestionDetails() {
  const { id } = useParams();

  const question = codingQuestions.find(
    (q) => q.id === Number(id)
  );

  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("// Write your solution here");
  const [output, setOutput] = useState("");

  if (!question) {
    return <h2>Question Not Found</h2>;
  }

  const runCode = () => {
    setOutput("Run functionality coming soon...");
  };

  const submitCode = () => {
    setOutput("Submit functionality coming soon...");
  };

  const resetCode = () => {
    setCode("// Write your solution here");
    setOutput("");
  };

  return (
    <div className="p-6 space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          {question.id}. {question.title}
        </h1>

        <div className="flex gap-3 mt-3">

          <span className="px-3 py-1 rounded bg-green-600 text-white">
            {question.difficulty}
          </span>

          <span className="px-3 py-1 rounded bg-blue-600 text-white">
            {question.topic}
          </span>

        </div>

        <div className="mt-3">
          <strong>Companies:</strong>{" "}
          {question.companies.join(", ")}
        </div>

      </div>

      <div>
        <h2 className="font-bold text-xl">Description</h2>
        <p>{question.description}</p>
      </div>

      <div>
        <h2 className="font-bold text-xl">Example</h2>
        <pre>{question.example}</pre>
      </div>

      <div>
        <h2 className="font-bold text-xl">Constraints</h2>
        <pre>{question.constraints}</pre>
      </div>

      <div className="flex gap-3 items-center">

        <label>Language</label>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
          <option value="c">C</option>
        </select>

      </div>

      <Editor
        height="500px"
        language={language}
        value={code}
        onChange={(value) => setCode(value)}
      />

      <div className="flex gap-3">

        <button
          onClick={runCode}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Run
        </button>

        <button
          onClick={submitCode}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Submit
        </button>

        <button
          onClick={resetCode}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Reset
        </button>

      </div>

      <div>

        <h2 className="text-xl font-bold">Output</h2>

        <div className="border rounded p-4 min-h-[120px] bg-gray-100">
          {output || "No output yet"}
        </div>

      </div>

    </div>
  );
}
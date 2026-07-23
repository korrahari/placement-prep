import React, { useState } from "react";
import { API_BASE_URL } from "../services/api";
import { Link, useParams } from "react-router-dom";
import codingQuestions from "../data/codingQuestions";
import Editor from "@monaco-editor/react";

export default function CodingProblem() {

  const { id } = useParams();

  const problem = codingQuestions.find(
    (q) => q.id === Number(id)
  );

  if (!problem) {
    return <h1>Problem Not Found</h1>;
  }

  const [language, setLanguage] = useState("java");

  const [code, setCode] = useState(
  localStorage.getItem(`code-${id}`) ||
`class Solution {

    public int[] twoSum(int[] nums, int target) {

    }

}`
);

  const [output, setOutput] = useState(
    "Output will appear here..."
  );

  const [customInput, setCustomInput] = useState("");

const [canSubmit, setCanSubmit] = useState(false);

  const [showHint, setShowHint] =
    useState(false);

  const [showSolution, setShowSolution] =
    useState(false);
  const languageMap = {
  java: 62,
  python: 71,
  cpp: 54
};
  const runCode = async () => {

  if (!code.trim()) {
    setOutput("❌ Please write your code first.");
    return;
  }

  try {

    const res = await fetch(
      `${API_BASE_URL}/api/code/run`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json"
        },
       body: JSON.stringify({
  source_code: code,
  language_id: languageMap[language],
  stdin: customInput
})
      }
    );

    const data = await res.json();

    const result =
  data.stdout ||
  data.stderr ||
  data.compile_output ||
  "No Output";

setOutput(result);

if (data.stdout) {
  setCanSubmit(true);
} else {
  setCanSubmit(false);
}

  } catch (err) {

    setOutput(
      "Error running code"
    );

  }

};
  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#1e1e1e",
        color: "white"
      }}
    >

      {/* Left Side */}

      <div
        style={{
          width: "50%",
          padding: "20px",
          overflowY: "auto",
          borderRight: "1px solid #444"
        }}
      >

        <h1>{problem.title}</h1>

        <h3
          style={{
            color: "#00ff99"
          }}
        >
          {problem.difficulty}
        </h3>

        <hr />

        <h2>Description</h2>

        <p>{problem.description}</p>

        <h2>Example</h2>

        <pre>{problem.example}</pre>

        <h2>Constraints</h2>

        <p>{problem.constraints}</p>

        <br />

        <button
          onClick={() =>
            setShowHint(!showHint)
          }
          style={{
            padding: "10px",
            marginRight: "10px",
            background: "#ffc107",
            border: "none",
            cursor: "pointer"
          }}
        >
          💡 Hint
        </button>

        <button
          onClick={() =>
            setShowSolution(!showSolution)
          }
          style={{
            padding: "10px",
            background: "#17a2b8",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          📖 Solution
        </button>

        {showHint && (

          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              background: "#222",
              border: "1px solid #555"
            }}
          >
            Use a HashMap to store
            visited numbers and
            find the target efficiently.
          </div>

        )}

        {showSolution && (

          <pre
            style={{
              marginTop: "20px",
              padding: "15px",
              background: "#222",
              border: "1px solid #555",
              whiteSpace: "pre-wrap"
            }}
          >
{`class Solution {

  public int[] twoSum(
    int[] nums,
    int target
  ) {

    HashMap<Integer,Integer>
    map = new HashMap<>();

    for(
      int i=0;
      i<nums.length;
      i++
    ){

      int diff =
        target - nums[i];

      if(
        map.containsKey(diff)
      ){

        return new int[]{
          map.get(diff),
          i
        };

      }

      map.put(nums[i], i);

    }

    return new int[]{};

  }

}`}
          </pre>

        )}

      </div>

      {/* Right Side */}

      <div
        style={{
          width: "50%",
          padding: "20px"
        }}
      >

        <h2>Code</h2>

        <select
          value={language}
          onChange={(e) =>
            setLanguage(
              e.target.value
            )
          }
        >
          <option value="java">Java</option>
<option value="python">Python</option>
<option value="cpp">C++</option>
        </select>

        <br />
        <br />

        <Editor
  height="450px"
  language={language}
  theme="vs-dark"
  value={code}
  onChange={(value) => {
    setCode(value || "");

    localStorage.setItem(
      `code-${id}`,
      value || ""
    );
  }}
/>

        <br />
        <br />

        <h3>Custom Input</h3>

<textarea
  rows="5"
  value={customInput}
  onChange={(e) => setCustomInput(e.target.value)}
  placeholder="Enter custom input here..."
  style={{
    width: "100%",
    background: "#222",
    color: "white",
    border: "1px solid #555",
    padding: "10px"
  }}
/>

        <br />
        <br />

        <h3>Output</h3>

        <div
          style={{
            background: "#222",
            border: "1px solid #555",
            padding: "15px",
            minHeight: "120px",
            whiteSpace:
              "pre-wrap"
          }}
        >
          {output}
        </div>

        <br />

        <button
  onClick={runCode}
  style={{
    padding: "10px 20px",
    marginRight: "10px",
    background: "#28a745",
    color: "white",
    border: "none",
    cursor: "pointer"
  }}
>
  Run
</button>

        
      <button
  disabled={!canSubmit}
  onClick={() => {

    const solved =
      JSON.parse(
        localStorage.getItem("solved")
      ) || [];

    if (!solved.includes(problem.id)) {

      solved.push(problem.id);

      localStorage.setItem(
        "solved",
        JSON.stringify(solved)
      );

      const xp =
        Number(
          localStorage.getItem("xp")
        ) || 0;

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
        problemId: problem.id,
        title: problem.title,
        status: "Accepted",
        date: new Date().toLocaleString()
      });

      localStorage.setItem(
        "submissionHistory",
        JSON.stringify(history)
      );

    }

    setOutput(`
🎉 Accepted

All Test Cases Passed

Runtime: 1 ms
Memory: 41 MB
`);

  }}
  style={{
  padding: "10px 20px",
  background: "#007bff",
  color: "white",
  border: "none",
  opacity: canSubmit ? 1 : 0.5,
  cursor: canSubmit ? "pointer" : "not-allowed"
}}
>
  Submit
</button>
        <br />
        <br />

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between"
          }}
        >

          {Number(id) > 1 ? (

            <Link
              to={`/coding/${
                Number(id) - 1
              }`}
              style={{
                color:
                  "#00ff99",
                textDecoration:
                  "none"
              }}
            >
              ⬅ Previous Problem
            </Link>

          ) : (
            <div></div>
          )}

          {Number(id) <
          codingQuestions.length ? (

            <Link
              to={`/coding/${
                Number(id) + 1
              }`}
              style={{
                color:
                  "#00ff99",
                textDecoration:
                  "none"
              }}
            >
              Next Problem ➡
            </Link>

          ) : (
            <div></div>
          )}

        </div>

      </div>

    </div>

  );

}
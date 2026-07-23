import React, { useEffect } from "react";
import Editor from "@monaco-editor/react";
import { getUserItem, setUserItem } from "../../utils/userStorage";

export default function CodeEditor({
  language,
  setLanguage,
  code,
  setCode,
  problemId,
  problem,
}) {
  const getMethodName = () => {
    if (!problem || !problem.title) return "solve";
    const title = problem.title;
    if (title === "Two Sum") return "twoSum";
    if (title === "Reverse String") return "reverseString";
    if (title === "Valid Parentheses") return "isValid";
    if (title === "Binary Search") return "search";

    // camelCase conversion
    return title
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .split(" ")
      .map((w, i) => (i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
      .join("");
  };

  const getMethodArgs = () => {
    if (!problem || !problem.title) return "*args";
    if (problem.title === "Two Sum") return "nums, target";
    if (problem.title === "Reverse String") return "s";
    if (problem.title === "Valid Parentheses") return "s";
    if (problem.title === "Binary Search") return "nums, target";
    return "*args";
  };

  const methodName = getMethodName();
  const methodArgs = getMethodArgs();

  const defaultCode = {
    python: `class Solution:
    def ${methodName}(self, ${methodArgs}):
        # Write your optimal solution here
        pass
`,
    javascript: `class Solution {
    ${methodName}(${methodArgs === "*args" ? "...args" : methodArgs}) {
        // Write your optimal solution here
        
    }
}
`,
    java: `class Solution {
    public Object ${methodName}(Object... args) {
        // Write your solution here
        return null;
    }
}
`,
    cpp: `class Solution {
public:
    auto ${methodName}() {
        // Write your solution here
    }
};
`
  };

  useEffect(() => {
    const savedCode = getUserItem(`code-${problemId}-${language}`);
    if (savedCode) {
      setCode(savedCode);
    } else {
      setCode(defaultCode[language] || defaultCode.python);
    }
  }, [problemId, language]);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);

    const saved = getUserItem(`code-${problemId}-${lang}`);
    if (saved) {
      setCode(saved);
    } else {
      setCode(defaultCode[lang] || defaultCode.python);
    }
  };

  return (
    <div
      style={{
        background: "#1e293b",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        borderRadius: "14px",
        padding: "16px",
        marginBottom: "16px"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
          paddingBottom: "12px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
        }}
      >
        <div style={{ fontSize: "16px", fontWeight: "700", color: "#ffffff", display: "flex", alignItems: "center", gap: "8px" }}>
          <span>⚙️ Code Editor</span>
        </div>

        <select
          value={language}
          onChange={handleLanguageChange}
          style={{
            background: "#0f172a",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            color: "#60a5fa",
            padding: "8px 14px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            outline: "none"
          }}
        >
          <option value="python">Python 3</option>
          <option value="javascript">JavaScript (ES6)</option>
          <option value="java">Java 17</option>
          <option value="cpp">C++ 20</option>
        </select>
      </div>

      <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(255, 255, 255, 0.08)" }}>
        <Editor
          height="450px"
          language={language === "cpp" ? "cpp" : language}
          theme="vs-dark"
          value={code}
          onChange={(value) => {
            const val = value || "";
            setCode(val);
            setUserItem(`code-${problemId}-${language}`, val);
          }}
          options={{
            fontSize: 14,
            fontFamily: "'Fira Code', 'Cascadia Code', monospace",
            minimap: { enabled: false },
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: "on",
            padding: { top: 12 }
          }}
        />
      </div>
    </div>
  );
}
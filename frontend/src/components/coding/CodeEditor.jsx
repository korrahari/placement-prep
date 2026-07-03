import React from "react";
import Editor from "@monaco-editor/react";

export default function CodeEditor({
  language,
  setLanguage,
  code,
  setCode,
  problemId,
}) {
  const defaultCode = {
    java: `class Solution {

    public static void main(String[] args){

    }

}`,

    python: `def solve():
    pass

if __name__ == "__main__":
    solve()`,

    cpp: `#include <bits/stdc++.h>
using namespace std;

int main(){

    return 0;

}`
  };

  const handleLanguageChange = (e) => {
    const lang = e.target.value;

    setLanguage(lang);

    if (!localStorage.getItem(`code-${problemId}-${lang}`)) {
      setCode(defaultCode[lang]);
    } else {
      setCode(
        localStorage.getItem(`code-${problemId}-${lang}`)
      );
    }
  };

  return (
    <div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px"
        }}
      >

        <h2>Code Editor</h2>

        <select
          value={language}
          onChange={handleLanguageChange}
          style={{
            padding: "8px"
          }}
        >
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
        </select>

      </div>

      <Editor
        height="500px"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={(value) => {

          setCode(value);

          localStorage.setItem(
            `code-${problemId}-${language}`,
            value
          );

        }}
        options={{
          fontSize: 15,
          minimap: {
            enabled: false
          },
          automaticLayout: true,
          scrollBeyondLastLine: false,
          wordWrap: "on"
        }}
      />

    </div>
  );
}
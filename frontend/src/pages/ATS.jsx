import React, { useState } from "react";
import axios from "axios";

export default function ATS() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkATS = async () => {
    if (!file) {
      alert("Please select a PDF or DOCX resume.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:4000/api/ats/check",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(res.data);
    } catch (err) {
      console.log(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Server Error");
      }
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        padding: 40,
        color: "white",
        background: "#1e1e1e",
        minHeight: "100vh",
      }}
    >
      <h1>📊 ATS Resume Checker</h1>

      <br />

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <button onClick={checkATS}>
        {loading ? "Checking..." : "Check ATS Score"}
      </button>

      {result && (
        <div
          style={{
            marginTop: 30,
            background: "#2b2b2b",
            padding: 20,
            borderRadius: 10,
          }}
        >
          <h2>ATS Score : {result.score}%</h2>

          <h3>✅ Strengths</h3>
          <ul>
            {result.strengths?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>❌ Weaknesses</h3>
          <ul>
            {result.weaknesses?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>📌 Missing Skills</h3>
          <ul>
            {result.missingSkills?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>💡 Suggestions</h3>
          <ul>
            {result.suggestions?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
import React, { useState } from "react";
import api from "../services/api";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  const upload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Select a PDF first");
      return;
    }

    try {
      const fd = new FormData();
      fd.append("resume", file);

      const res = await api.post(
        "/api/ai/resume",
        fd,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(res.data);
      setSuggestions(res.data.suggestions || []);
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <h1>AI Resume Analyzer</h1>

      <form onSubmit={upload}>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">
          Upload
        </button>
      </form>

      <br />

      {suggestions.map((s, i) => (
        <p key={i}>{s}</p>
      ))}
    </div>
  );
}
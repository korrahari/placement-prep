import React, { useState } from "react";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:4000";

export default function LinkedInOptimizer() {
  const [headline, setHeadline] = useState("");
  const [about, setAbout] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [result, setResult] = useState(null);

  const optimize = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "/api/linkedin/optimize",
        {
          headline,
          about,
          skills,
          experience,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(res.data);

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      style={{
        background: "#1e1e1e",
        color: "white",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h1>💼 LinkedIn Optimizer</h1>

      <input
        type="text"
        placeholder="Headline"
        value={headline}
        onChange={(e) => setHeadline(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
        }}
      />

      <textarea
        placeholder="About"
        value={about}
        onChange={(e) => setAbout(e.target.value)}
        rows="5"
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
        }}
      />

      <textarea
        placeholder="Skills (comma separated)"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        rows="3"
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
        }}
      />

      <textarea
        placeholder="Experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        rows="5"
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
        }}
      />

      <button
        onClick={optimize}
        style={{
          padding: "12px 20px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Optimize Profile
      </button>

      {result && (
        <div
          style={{
            marginTop: "30px",
            background: "#2c2c2c",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>Profile Score: {result.score}/100</h2>

          <h3>Improved Headline</h3>
          <p>{result.headline}</p>

          <h3>Improved About</h3>
          <p>{result.about}</p>

          <h3>Missing Skills</h3>
          <ul>
            {result.missingSkills?.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <h3>Suggestions</h3>
          <ul>
            {result.suggestions?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
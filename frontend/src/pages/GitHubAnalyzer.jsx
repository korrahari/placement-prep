import React, { useState } from "react";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:4000";

export default function GitHubAnalyzer() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);

  const analyze = async () => {
    if (!username) {
      alert("Enter GitHub Username");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "/api/github/analyze",
        { username },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProfile(res.data.profile);
      setRepos(res.data.repos);

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "GitHub User Not Found");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#1e1e1e",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1>🐙 GitHub Analyzer</h1>

      <input
        type="text"
        placeholder="Enter GitHub Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <button onClick={analyze}>
        Analyze
      </button>

      {profile && (
        <div
          style={{
            marginTop: "30px",
            background: "#2c2c2c",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <img
            src={profile.avatar_url}
            alt="avatar"
            width="120"
            style={{ borderRadius: "50%" }}
          />

          <h2>{profile.name}</h2>

          <p>@{profile.login}</p>

          <p>{profile.bio}</p>

          <p>Followers : {profile.followers}</p>

          <p>Following : {profile.following}</p>

          <p>Public Repositories : {profile.public_repos}</p>
        </div>
      )}

      {repos.length > 0 && (
        <>
          <h2 style={{ marginTop: "30px" }}>
            Repositories
          </h2>

          {repos.map((repo) => (
            <div
              key={repo.id}
              style={{
                background: "#333",
                marginBottom: "15px",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              <h3>{repo.name}</h3>

              <p>{repo.description}</p>

              <p>⭐ Stars : {repo.stargazers_count}</p>

              <p>🍴 Forks : {repo.forks_count}</p>

              <p>💻 Language : {repo.language}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
import React, {useState,useEffect} from "react";
import { Link } from "react-router-dom";
import codingQuestions from "../data/codingQuestions";
console.log("Questions Loaded:", codingQuestions.length);

export default function CodingPractice() {

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");
  const [company, setCompany] = useState("All");

  const [showFavorites, setShowFavorites] =
    useState(false);
  const [page, setPage] = useState(1);

const QUESTIONS_PER_PAGE = 50;

  const [favorites, setFavorites] = useState(() =>
  JSON.parse(localStorage.getItem("favorites")) || []
);


const questions = codingQuestions;
console.log("Questions:", codingQuestions.length);

  const solved =
    JSON.parse(
      localStorage.getItem("solved")
    ) || [];
  const xp =
  Number(
    localStorage.getItem("xp")
  ) || 0;

  const streak =
  Number(
    localStorage.getItem("streak")
  ) || 0;

  const toggleFavorite = (id) => {

    let updated;

    if (favorites.includes(id)) {

      updated = favorites.filter(
        (favId) => favId !== id
      );

    } else {

      updated = [...favorites, id];

    }

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );

  };

  const easyTotal =
    questions.filter(
      q => q.difficulty === "Easy"
    ).length;

  const mediumTotal =
    questions.filter(
      q => q.difficulty === "Medium"
    ).length;

  const hardTotal =
    questions.filter(
      q => q.difficulty === "Hard"
    ).length;

  const easySolved =
    questions.filter(
      q =>
        q.difficulty === "Easy" &&
        solved.includes(q.id)
    ).length;

  const mediumSolved =
    questions.filter(
      q =>
        q.difficulty === "Medium" &&
        solved.includes(q.id)
    ).length;

  const hardSolved =
    questions.filter(
      q =>
        q.difficulty === "Hard" &&
        solved.includes(q.id)
    ).length;
  const rank =
  xp >= 100
    ? "Coding Master"
    : xp >= 60
    ? "Advanced"
    : xp >= 30
    ? "Intermediate"
    : "Beginner";
  const filteredQuestions =
  questions.filter((q) => {

    const matchesCompany =
      company === "All" ||
      q.companies?.includes(company);

    const matchesFavorite =
      !showFavorites ||
      favorites.includes(q.id);

    const matchesSearch =
      q.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );

    const matchesDifficulty =
      difficulty === "All" ||
      q.difficulty === difficulty;

    const matchesTopic =
      topic === "All" ||
      q.topic === topic;

    return (
      matchesSearch &&
      matchesDifficulty &&
      matchesTopic &&
      matchesCompany &&
      matchesFavorite
    );

  });

const totalPages = Math.ceil(
  filteredQuestions.length /
  QUESTIONS_PER_PAGE
);

const start =
  (page - 1) *
  QUESTIONS_PER_PAGE;

const currentQuestions =
  filteredQuestions.slice(
    start,
    start + QUESTIONS_PER_PAGE
  );

useEffect(() => {

  setPage(1);

}, [
  search,
  difficulty,
  topic,
  company,
  showFavorites
]);

  return (

    <div
      style={{
        padding: "30px",
        backgroundColor: "#1e1e1e",
        minHeight: "100vh",
        color: "white"
      }}
    >

      <h1>💻 Coding Practice</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          margin: "20px 0",
          flexWrap: "wrap"
        }}
      >

        <div
          style={{
            background: "#222",
            padding: "15px",
            borderRadius: "10px",
            minWidth: "150px"
          }}
        >
          
          🔥 Streak
          <h2>{streak} Days</h2>
          
        </div>

        <div
          style={{
            background: "#222",
            padding: "15px",
            borderRadius: "10px",
            minWidth: "150px"
          }}
        >
          ✅ Solved
          <h2>{solved.length}</h2>
        </div>

        <div
          style={{
            background: "#222",
            padding: "15px",
            borderRadius: "10px",
            minWidth: "150px"
          }}
        >
          ⭐ Favorites
          <h2>{favorites.length}</h2>
        </div>

        <div
          style={{
            background: "#222",
            padding: "15px",
            borderRadius: "10px",
            minWidth: "150px"
          }}
        >
          🏆 Rank
          <h2>{rank}</h2>
        </div>

      </div>
    

      <h3>
        Solved : {solved.length}/{questions.length}
      </h3>

      <div
  style={{
    display: "flex",
    gap: "20px",
    marginBottom: "20px"
  }}
>
  <span style={{ color: "#00ff99" }}>
    Easy: {easySolved}/{easyTotal}
  </span>

  <span style={{ color: "orange" }}>
    Medium: {mediumSolved}/{mediumTotal}
  </span>

  <span style={{ color: "red" }}>
    Hard: {hardSolved}/{hardTotal}
  </span>
  </div>

<div
  style={{
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
    flexWrap: "wrap"
  }}
>
  <div
    style={{
      background: "#222",
      padding: "15px",
      borderRadius: "10px",
      width: "250px"
    }}
  >
    <h3>🎯 Daily Challenge</h3>

    <p>Merge Intervals</p>

    <p>Reward: +10 XP</p>
  </div>

  <div
    style={{
      background: "#222",
      padding: "15px",
      borderRadius: "10px",
      width: "250px"
    }}
  >
    <h3>⚡ XP Progress</h3>

    <p>
      XP: {xp}/100
    </p>

    <progress
      value={xp}
      max="100"
      style={{
        width: "100%"
      }}
    />
  </div>
  <div
  style={{
    background: "#222",
    padding: "15px",
    borderRadius: "10px",
    width: "250px"
  }}
>
  <h3>📊 Stats</h3>

  <p>Total Problems: {questions.length}</p>

  <p>Solved: {solved.length}</p>

  <p>
    Success Rate: {
      Math.round(
        (solved.length / questions.length) * 100
      )
    }%
  </p>
  <div
  style={{
    background: "#222",
    padding: "15px",
    borderRadius: "10px",
    width: "250px"
  }}
>
  <h3>🎖 Level</h3>

  <h2>
    {xp >= 100
      ? "Level 4"
      : xp >= 60
      ? "Level 3"
      : xp >= 30
      ? "Level 2"
      : "Level 1"}
  </h2>
  <h2>Total Questions: {codingQuestions.length}</h2>
  <p>
    Next Level:
    {xp >= 100
      ? " Max Level"
      : ` ${100 - xp} XP Left`}
  </p>
</div>
</div>
</div>

<div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  }}
>
  <Link
    to="/leaderboard"
    style={{
      display: "inline-block",
      background: "#007bff",
      color: "white",
      padding: "10px 20px",
      borderRadius: "8px",
      textDecoration: "none"
    }}
  >
    🏆 View Leaderboard
  </Link>
  <Link
  to="/profile"
  style={{
    display: "inline-block",
    background: "#6f42c1",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none"
  }}
>
  👤 Profile
</Link>

  <Link
    to="/contest"
    style={{
      display: "inline-block",
      background: "#ff9800",
      color: "white",
      padding: "10px 20px",
      borderRadius: "8px",
      textDecoration: "none"
    }}
  >
    ⚔️ Contest
  </Link>
  <Link
  to="/history"
  style={{
    display: "inline-block",
    background: "#6c757d",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none"
  }}
>
  📜 Submission History
</Link>
  <Link
  to="/contest-history"
  style={{
    display: "inline-block",
    background: "#6f42c1",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none"
  }}
>
  ⛬ ContestHistory
</Link>
</div>

<div
  style={{
    background: "#222",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px"
  }}
>
  <h3>🏅 Badges</h3>

  <div
    style={{
      display: "flex",
      gap: "10px",
      flexWrap: "wrap"
    }}
  >
    {solved.length >= 1 && (
      <span>🥉 First Solve</span>
    )}

    {solved.length >= 5 && (
      <span>🥈 Problem Solver</span>
    )}

    {solved.length >= 8 && (
      <span>🥇 Coding Master</span>
    )}
  </div>
</div>

<hr />
<br />
<button
  onClick={() => {
    localStorage.removeItem("solved");
    localStorage.removeItem("xp");
    localStorage.removeItem("streak");
    localStorage.removeItem("favorites");
    window.location.reload();
  }}
  style={{
    background: "red",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer"
  }}
>
  🔄 Reset Progress
</button>

<br />
<br />
<div
  style={{
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px",
    alignItems: "center"
  }}
>

<input
    type="text"
    placeholder="Search Problems"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      padding: "10px",
      width: "300px"
    }}
  />

  <select
    value={difficulty}
    onChange={(e) => setDifficulty(e.target.value)}
    style={{ padding: "8px" }}
  >
    <option>All</option>
    <option>Easy</option>
    <option>Medium</option>
    <option>Hard</option>
  </select>

  <select
    value={topic}
    onChange={(e) => setTopic(e.target.value)}
    style={{ padding: "8px" }}
  >
    <option>All</option>
    <option>Array</option>
    <option>String</option>
    <option>Stack</option>
    <option>Binary Search</option>
    <option>Design</option>
  </select>

  <select
    value={company}
    onChange={(e) => setCompany(e.target.value)}
    style={{ padding: "8px" }}
  >
    <option>All</option>
    <option>Amazon</option>
    <option>Google</option>
    <option>Microsoft</option>
    <option>Adobe</option>
    <option>Meta</option>
  </select>

  <label>
    <input
      type="checkbox"
      checked={showFavorites}
      onChange={() =>
        setShowFavorites(!showFavorites)
      }
    />
    ⭐ Favorites Only
  </label>
  </div>

    
      <br />
      <br />

      <table
        width="100%"
        cellPadding="12"
        style={{
          borderCollapse: "collapse"
        }}
      >

        <thead>

          <tr>
            <th align="left">✓</th>
            <th align="left">⭐</th>
            <th align="left">#</th>
            <th align="left">Title</th>
            <th align="left">Topic</th>
            <th align="left">Companies</th>   
            <th align="left">Difficulty</th>
          </tr>

        </thead>

        <tbody>

  {filteredQuestions.length === 0 ? (

    <tr>
      <td
        colSpan="7"
        style={{
          textAlign: "center",
          padding: "20px"
        }}
      >
        No Problems Found
      </td>
    </tr>

  ) : (

    currentQuestions.map((q) => (

      <tr
        key={q.id}
        style={{
          borderBottom: "1px solid #444"
        }}
      >

        <td>
          {solved.includes(q.id) ? "✔" : "⬜"}
        </td>

        <td>
          <span
            onClick={() =>
              toggleFavorite(q.id)
            }
            style={{
              cursor: "pointer",
              fontSize: "20px"
            }}
          >
            {favorites.includes(q.id)
              ? "⭐"
              : "☆"}
          </span>
        </td>

        <td>{q.id}</td>

        <td>
          <Link
            to={`/coding/${q.id}`}
            style={{
              color: "white",
              textDecoration: "none"
            }}
          >
            {q.title}
          </Link>
        </td>

        <td>{q.topic}</td>

        <td>
          {q.companies?.map(
            (company, index) => (
              <span
                key={index}
                style={{
                  background: "#333",
                  padding: "4px 8px",
                  borderRadius: "5px",
                  marginRight: "5px",
                  fontSize: "12px"
                }}
              >
                {company}
              </span>
            )
          )}
        </td>

        <td
          style={{
            color:
              q.difficulty === "Easy"
                ? "#00ff99"
                : q.difficulty === "Medium"
                ? "orange"
                : "red"
          }}
        >
          {q.difficulty}
        </td>

      </tr>

    ))

  )}

</tbody>

      </table>
      <br />

<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "10px"
  }}
>

  <button
    disabled={page === 1}
    onClick={() =>
      setPage(page - 1)
    }
  >
    Previous
  </button>

  <span>
  Page {page} of {totalPages}
</span>

  <button
    disabled={
      page === totalPages
    }
    onClick={() =>
      setPage(page + 1)
    }
  >
    Next
  </button>

</div>

    </div>

  );

}
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MockInterview() {

  const [data, setData] = useState(null);
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);

  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);

  const [technicalScore, setTechnicalScore] = useState(0);
  const [communication, setCommunication] = useState("");
  const [technicalLevel, setTechnicalLevel] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    loadInterview();
  }, []);

  const loadInterview = async () => {

    try {

      const res = await axios.get(
        "http://localhost:4000/api/mock/generate?t=" +
        Date.now()
      );

      setData(res.data);
      setCurrent(0);
      setFinished(false);
      setAnswer("");
      setAnswers([]);
      setTechnicalScore(0);
      setCommunication("");
      setTechnicalLevel("");
      setRecommendations([]);

    } catch (err) {

      console.log(err);

    }

  };

  if (!data) return <h2>Loading...</h2>;

  const finishInterview = () => {

    const allAnswers = [...answers, answer];

    let totalWords = allAnswers
      .join(" ")
      .trim()
      .split(/\s+/)
      .length;

    let score = 0;

    if (totalWords > 100)
      score = 9;
    else if (totalWords > 70)
      score = 8;
    else if (totalWords > 50)
      score = 7;
    else if (totalWords > 30)
      score = 6;
    else
      score = 4;

    setTechnicalScore(score);

    let comm = "";

    if (totalWords > 100)
      comm = "Excellent";
    else if (totalWords > 50)
      comm = "Good";
    else
      comm = "Needs Improvement";

    setCommunication(comm);

    let tech = "";

    if (score >= 8)
      tech = "Excellent";
    else if (score >= 6)
      tech = "Good";
    else
      tech = "Needs Improvement";

    setTechnicalLevel(tech);

    let rec = [];

    if (score < 6) {
      rec.push("Practice Java");
      rec.push("Practice DBMS");
      rec.push("Practice HR Questions");
    } else {
      rec.push("Keep Practicing");
    }

    setRecommendations(rec);

    axios.post(
      "http://localhost:4000/api/progress/interview",
      {
        user: "123456789",
        score: score * 10,
        strengths: [
          "Communication",
          "Technical Skills"
        ],
        improvements: rec,
        recommendations: rec
      }
    )
    .then(() => {
      setFinished(true);
    })
    .catch(() => {
      setFinished(true);
    });

  };

  if (finished) {

    return (

      <div>

        <h1>🎤 AI Mock Interview</h1>

        <h2>✅ Interview Completed</h2>

        <h3>
          Questions Answered :
          {data.totalQuestions}
        </h3>

        <h3>
          AI Score :
          {technicalScore}/10
        </h3>

        <h3>
          Communication :
          {communication}
        </h3>

        <h3>
          Technical Knowledge :
          {technicalLevel}
        </h3>

        <h3>
          Recommended Topics
        </h3>

        {
          recommendations.map((item, index) => (

            <p key={index}>
              • {item}
            </p>

          ))
        }

        <button onClick={loadInterview}>
          Start Again
        </button>

      </div>

    );

  }

  return (

    <div>

      <h1>
        🎤 AI Mock Interview
      </h1>

      <h2>
        Question {current + 1} / {data.totalQuestions}
      </h2>

      <h3>
        {data.questions[current]}
      </h3>

      <textarea

        rows="6"
        cols="60"

        value={answer}

        placeholder="Type your answer here..."

        onChange={(e) =>
          setAnswer(e.target.value)
        }

      />

      <br />
      <br />

      <button

        onClick={() => {

          const newAnswers = [
            ...answers,
            answer
          ];

          setAnswers(newAnswers);

          setAnswer("");

          if (
            current + 1 ===
            data.totalQuestions
          ) {

            finishInterview();

          } else {

            setCurrent(
              current + 1
            );

          }

        }}

      >

        {
          current + 1 ===
          data.totalQuestions
            ? "Finish Interview"
            : "Next"
        }

      </button>

    </div>

  );

}
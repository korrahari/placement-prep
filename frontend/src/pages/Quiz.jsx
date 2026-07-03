import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Quiz() {

  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    loadQuiz();
  }, []);

  const loadQuiz = async () => {

    try {

      const res = await axios.get(
        "http://localhost:4000/api/quiz/weekly?t=" +
        Date.now()
      );

      setQuiz(res.data);

      setCurrent(0);
      setScore(0);
      setSelected("");
      setFinished(false);

    } catch (err) {

      console.log(err);

    }

  };

  if (!quiz) return <h2>Loading...</h2>;

  const q = quiz.questions[current];

  const saveProgress = async (finalScore) => {

    try {

      await axios.post(
        "http://localhost:4000/api/progress/quiz",
        {
          user: "123456789",

          score: Math.round(
            (finalScore / quiz.totalQuestions) * 100
          ),

          strengths: [
            "Java",
            "DSA"
          ],

          improvements: [
            "SQL",
            "Aptitude"
          ],

          recommendations: [
            "Practice SQL",
            "Solve Aptitude Questions",
            "Attend Mock Interview"
          ]

        }

      );

    } catch (err) {

      console.log(err);

    }

  };

  const next = () => {

    if (selected === "") {

      alert(
        "Please select an option before proceeding."
      );

      return;

    }

    let finalScore = score;

    if (selected === q.answer) {

      finalScore = score + 1;

      setScore(finalScore);

    }

    setSelected("");

    if (current + 1 === quiz.questions.length) {

      saveProgress(finalScore);

      setFinished(true);

    }

    else {

      setCurrent(current + 1);

    }

  };

  if (finished) {

    return (

      <div>

        <h1>📝 Quiz Completed</h1>

        <hr />

        <h2>
          Quiz Score : {score}/{quiz.totalQuestions}
        </h2>

        <h3>Strengths</h3>

        <p>✅ Java</p>

        <p>✅ DSA</p>

        <h3>Need Improvement</h3>

        <p>• SQL</p>

        <p>• Aptitude</p>

        <h3>AI Recommendation</h3>

        <p>• Practice SQL</p>

        <p>• Solve Aptitude Questions</p>

        <p>• Attend Mock Interview</p>

        <button
          onClick={() => {

            loadQuiz();

          }}
        >
          Start Again
        </button>

      </div>

    );

  }

  return (

    <div>

      <h1>
        📝 Weekly Placement Quiz
      </h1>

      <h2>
        Question {current + 1}
        /
        {quiz.totalQuestions}
      </h2>

      <h3>
        {q.question}
      </h3>

      {

        q.options.map((op, index) => (

          <div key={index}>

            <input

              type="radio"

              name="option"

              value={op}

              checked={
                selected === op
              }

              onChange={() =>
                setSelected(op)
              }

            />

            {" "}

            {op}

          </div>

        ))

      }

      <br />

      <button

        disabled={
          selected === ""
        }

        onClick={next}

      >

        {

          current + 1 ===
          quiz.totalQuestions

          ?

          "Submit Quiz"

          :

          "Next"

        }

      </button>

    </div>

  );

}
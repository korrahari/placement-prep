const java = require("../data/java");
const dsa = require("../data/dsa");
const aptitude = require("../data/aptitude");
const sql = require("../data/sql");
const dbms = require("../data/dbms");
const os = require("../data/os");
const cn = require("../data/cn");
const javascript = require("../data/javascript");
const react = require("../data/react");
const node = require("../data/node");

const categoryMap = {
  aptitude: { name: "Aptitude & Reasoning", data: aptitude },
  react: { name: "React.js Fundamentals", data: react },
  dsa: { name: "Data Structures & Algorithms", data: dsa },
  java: { name: "Java Programming", data: java },
  javascript: { name: "JavaScript Core", data: javascript },
  node: { name: "Node.js & Backend", data: node },
  sql: { name: "SQL & Databases", data: sql },
  dbms: { name: "DBMS Concepts", data: dbms },
  os: { name: "Operating Systems", data: os },
  cn: { name: "Computer Networks", data: cn },
};

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

exports.getWeeklyQuiz = async (req, res) => {
  try {
    const { category } = req.query;
    let questionPool = [];

    if (category && categoryMap[category.toLowerCase()]) {
      questionPool = categoryMap[category.toLowerCase()].data;
    } else {
      // Combined pool for ALL / Weekly Assessment
      questionPool = [
        ...java,
        ...dsa,
        ...aptitude,
        ...sql,
        ...dbms,
        ...os,
        ...cn,
        ...javascript,
        ...react,
        ...node,
      ];
    }

    const shuffledQuestions = shuffle(questionPool);
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 20;
    const selectedQuestions = shuffledQuestions.slice(0, Math.min(limit, shuffledQuestions.length));

    res.json({
      category: category ? (categoryMap[category.toLowerCase()]?.name || category) : "Weekly Assessment (All Topics)",
      totalQuestions: selectedQuestions.length,
      questions: selectedQuestions,
    });
  } catch (error) {
    console.error("Error generating quiz:", error);
    res.status(500).json({ error: "Failed to load quiz questions" });
  }
};
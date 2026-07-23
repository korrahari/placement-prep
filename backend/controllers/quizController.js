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

function isFluffOrSyllabus(q) {
  if (!q || !q.question) return true;
  const text = (q.question + " " + (q.options ? q.options.join(" ") : "")).toLowerCase();
  const qText = (q.question || "").trim().toLowerCase();

  return (
    /sun rises|sun sets|opposite direction|how many main directions|components folder stores|assets folder contains|organized folders improve|syllabus of|curriculum of|prerequisite of|what is unit test|default source folder/i.test(text) ||
    /^work\s*=\s*\?$/i.test(qText) ||
    /^time\s*=\s*\?$/i.test(qText) ||
    /^speed\s*=\s*\?$/i.test(qText) ||
    /^speed unit is/i.test(qText) ||
    /tests\?|measure\?|questions are (common|asked) in|problems mainly (involve|use)|is important for\?|is similar to\?|increases filling time\?|is based on\?|belongs to\?|deals with\?|means\?|is defined as|is part of|formula\?|is used for\?|compares\?|should avoid\?|refers to|stands for|is a type of|is generally measured in\?|are related by\?/i.test(text)
  );
}

function isBasicDefinition(q) {
  const text = (q.question || "").toLowerCase();
  return /stands for\?|is developed by\?|is defined as|is a\?|full form|syntax of|extension of|symbol for|what is [a-z0-9\s]+\?$/i.test(text) && text.length < 50;
}

function getRefinedScore(q) {
  const text = (q.question + " " + (q.options ? q.options.join(" ") : "")).toLowerCase();
  let score = (q.question || "").length * 0.4;

  if (isBasicDefinition(q) && !/time complexity|space complexity|o\(|deadlock|closure|async|join|subquery|probability|permutation|interest|speed/i.test(text)) {
    return 10;
  }

  // Aptitude Word Problems
  if (
    /train|boat|stream|compound interest|work.*together|days.*take|profit percentage|sugar|consumption|expenditure|probability.*head|ways.*seated|cistern|upstream|downstream|doubles itself|starting point|hands of a clock|men.*required|tank.*pipes/i.test(text) ||
    (text.includes("if") && text.includes("find")) ||
    (text.length > 45 && /\d+/.test(text))
  ) {
    score += 50;
  }

  if (/\d+.*[=+\-*/%].*\d+/.test(q.question)) score += 35;
  if (/time complexity|space complexity|o\(|big o|omega|theta/i.test(text)) score += 50;
  if (/deadlock|concurrency|multithreading|synchronization|volatile|atomic/i.test(text)) score += 45;
  if (/closure|prototype|event loop|async\/await|promise|currying|generator/i.test(text)) score += 45;
  if (/join|subquery|foreign key|group by|having|indexing|b-tree|acid|isolation/i.test(text)) score += 45;
  if (/binary search tree|dynamic programming|dijkstra|bellman|kruskal|prim|floyd|red-black|avl|trie|segment tree|heap/i.test(text)) score += 45;

  if (q.options) {
    q.options.forEach((opt) => {
      if (opt.length > 25) score += 5;
    });
  }
  return Math.round(score);
}

function decorateQuestionPool(rawPool) {
  // 1. Filter out syllabus/fluff entries
  const cleanPool = rawPool.filter((q) => !isFluffOrSyllabus(q));

  // 2. Score questions by complexity
  const scored = cleanPool.map((q) => ({ q, score: getRefinedScore(q) }));
  scored.sort((a, b) => b.score - a.score);

  const total = scored.length;
  const hardCut = Math.floor(total * 0.35);
  const medCut = Math.floor(total * 0.70);

  return scored.map((item, idx) => {
    let diff = "Easy";
    if (idx < hardCut) diff = "Hard";
    else if (idx < medCut) diff = "Medium";

    return {
      ...item.q,
      difficulty: diff,
      complexityScore: Math.round(item.score),
    };
  });
}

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
    const { category, level } = req.query;
    let questionPool = [];

    if (category && category.toLowerCase() !== "all" && categoryMap[category.toLowerCase()]) {
      questionPool = decorateQuestionPool(categoryMap[category.toLowerCase()].data);
    } else {
      // Combined pool for ALL / Weekly Assessment with individual topic decoration
      questionPool = [
        ...decorateQuestionPool(java),
        ...decorateQuestionPool(dsa),
        ...decorateQuestionPool(aptitude),
        ...decorateQuestionPool(sql),
        ...decorateQuestionPool(dbms),
        ...decorateQuestionPool(os),
        ...decorateQuestionPool(cn),
        ...decorateQuestionPool(javascript),
        ...decorateQuestionPool(react),
        ...decorateQuestionPool(node),
      ];
    }

    const levelFilter = level ? level.toLowerCase() : "all";
    if (levelFilter !== "all") {
      questionPool = questionPool.filter(
        (q) => q.difficulty && q.difficulty.toLowerCase() === levelFilter
      );
    }

    // Shuffle pool first to randomize question selection
    const shuffledQuestions = shuffle(questionPool);
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 20;
    const selectedQuestions = shuffledQuestions.slice(0, Math.min(limit, shuffledQuestions.length));

    // Sort selectedQuestions in ascending order of complexity score so difficulty progressively increases from Q1 -> Q20
    selectedQuestions.sort((a, b) => (a.complexityScore || 0) - (b.complexityScore || 0));

    const levelLabel =
      levelFilter === "easy"
        ? "Easy"
        : levelFilter === "medium"
        ? "Medium"
        : levelFilter === "hard"
        ? "Hard"
        : "All Levels";

    res.json({
      category: category && category.toLowerCase() !== "all" ? (categoryMap[category.toLowerCase()]?.name || category) : "Weekly Assessment (All Topics)",
      level: levelLabel,
      totalAvailable: questionPool.length,
      totalQuestions: selectedQuestions.length,
      questions: selectedQuestions,
    });
  } catch (error) {
    console.error("Error generating quiz:", error);
    res.status(500).json({ error: "Failed to load quiz questions" });
  }
};
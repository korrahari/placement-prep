import React, { useEffect, useState } from "react";
import api from "../services/api";
import { getUserItem, setUserItem } from "../utils/userStorage";

const CATEGORIES = [
  {
    id: "aptitude",
    name: "Aptitude & Reasoning",
    icon: "🧮",
    color: "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30",
    gradientBtn: "from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500",
    description: "Quantitative math, speed calculations, ratios, logical & analytical reasoning.",
    badge: "Math & Logic",
    questionCount: 20,
  },
  {
    id: "react",
    name: "React.js & Frontend",
    icon: "⚛️",
    color: "from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30",
    gradientBtn: "from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500",
    description: "Hooks, state management, lifecycle, virtual DOM, and component design.",
    badge: "Web Dev",
    questionCount: 20,
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    icon: "⚡",
    color: "from-indigo-500/20 to-purple-500/20 text-indigo-400 border-indigo-500/30",
    gradientBtn: "from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500",
    description: "Arrays, Trees, Graphs, Sorting, Searching, Dynamic Programming.",
    badge: "Core Coding",
    questionCount: 20,
  },
  {
    id: "java",
    name: "Java Core & OOPs",
    icon: "☕",
    color: "from-red-500/20 to-orange-500/20 text-red-400 border-red-500/30",
    gradientBtn: "from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500",
    description: "Java syntax, OOP concepts, Collections, Multithreading, JVM.",
    badge: "Backend",
    questionCount: 20,
  },
  {
    id: "javascript",
    name: "JavaScript Fundamentals",
    icon: "🟡",
    color: "from-yellow-500/20 to-amber-500/20 text-yellow-400 border-yellow-500/30",
    gradientBtn: "from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500",
    description: "ES6+, Async/Await, Closures, Prototypes, Event Loop, Scope.",
    badge: "Essential",
    questionCount: 20,
  },
  {
    id: "node",
    name: "Node.js & Backend",
    icon: "🟢",
    color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
    gradientBtn: "from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500",
    description: "Express, REST APIs, Node Runtime, Middleware, Event Emitter.",
    badge: "Full Stack",
    questionCount: 20,
  },
  {
    id: "sql",
    name: "SQL & Databases",
    icon: "🗄️",
    color: "from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30",
    gradientBtn: "from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500",
    description: "Queries, JOINs, Group By, Indexing, Subqueries, Constraints.",
    badge: "Data",
    questionCount: 20,
  },
  {
    id: "dbms",
    name: "DBMS Concepts",
    icon: "💾",
    color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
    gradientBtn: "from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500",
    description: "ACID properties, Normalization (1NF-3NF), ER Diagrams, Locks.",
    badge: "CS Core",
    questionCount: 20,
  },
  {
    id: "os",
    name: "Operating Systems",
    icon: "🖥️",
    color: "from-teal-500/20 to-emerald-500/20 text-teal-400 border-teal-500/30",
    gradientBtn: "from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500",
    description: "Process scheduling, Virtual Memory, Deadlocks, Paging, Threads.",
    badge: "CS Core",
    questionCount: 20,
  },
  {
    id: "cn",
    name: "Computer Networks",
    icon: "🌐",
    color: "from-sky-500/20 to-indigo-500/20 text-sky-400 border-sky-500/30",
    gradientBtn: "from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500",
    description: "OSI & TCP/IP layers, IP addressing, DNS, HTTP/HTTPS, Sockets.",
    badge: "CS Core",
    questionCount: 20,
  },
  {
    id: "all",
    name: "Weekly All-In-One Mock",
    icon: "🎯",
    color: "from-violet-500/20 to-fuchsia-500/20 text-violet-300 border-violet-500/30",
    gradientBtn: "from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500",
    description: "A random 20-question grand assessment across all technical & math topics.",
    badge: "Grand Test",
    questionCount: 20,
  },
];

const LEVELS = [
  { id: "all", label: "All Levels", icon: "✨", desc: "Mixed questions" },
  { id: "easy", label: "Easy", icon: "🟢", desc: "Foundational concepts" },
  { id: "medium", label: "Medium", icon: "🟡", desc: "Intermediate application" },
  { id: "hard", label: "Hard", icon: "🔴", desc: "Advanced & tricky problems" },
];

const getLevelBadgeClass = (levelStr) => {
  const l = (levelStr || "").toLowerCase();
  if (l.includes("easy")) return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
  if (l.includes("medium")) return "bg-amber-500/20 text-amber-300 border-amber-500/40";
  if (l.includes("hard")) return "bg-red-500/20 text-red-300 border-red-500/40";
  return "bg-indigo-500/20 text-indigo-300 border-indigo-500/40";
};

export default function Quiz() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [cardLevels, setCardLevels] = useState({});
  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let interval = null;
    if (isTimerRunning && !finished) {
      interval = setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, finished]);

  const loadQuizForCategory = async (categoryId, level = selectedLevel) => {
    setIsLoading(true);
    setSelectedCategory(categoryId);
    setSelectedLevel(level);
    try {
      const categoryQuery = categoryId && categoryId !== "all" ? `&category=${categoryId}` : "";
      const levelQuery = level && level !== "all" ? `&level=${level}` : "";
      const res = await api.get(`/api/quiz/weekly?t=${Date.now()}${categoryQuery}${levelQuery}`);
      setQuiz(res.data);
      setCurrent(0);
      setUserAnswers({});
      setFinished(false);
      setSecondsElapsed(0);
      setIsTimerRunning(true);
      setShowReview(false);
    } catch (err) {
      console.error("Failed to load quiz:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCardLevelSelect = (catId, levelId) => {
    setCardLevels((prev) => ({
      ...prev,
      [catId]: levelId,
    }));
  };

  const handleSelectOption = (option) => {
    setUserAnswers((prev) => ({
      ...prev,
      [current]: option,
    }));
  };

  const calculateScore = () => {
    if (!quiz || !quiz.questions) return 0;
    let score = 0;
    quiz.questions.forEach((item, idx) => {
      const userAns = userAnswers[idx];
      if (
        userAns &&
        item.answer &&
        userAns.trim().toLowerCase() === item.answer.trim().toLowerCase()
      ) {
        score++;
      }
    });
    return score;
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainderSecs.toString().padStart(2, "0")}`;
  };

  const questions = quiz?.questions || [];
  const q = questions[current] || {};
  const totalQuestions = quiz?.totalQuestions || questions.length;
  const answeredCount = Object.keys(userAnswers).length;
  const progressPercent = Math.round(((current + 1) / (totalQuestions || 1)) * 100);

  const handleNext = () => {
    if (!userAnswers[current]) {
      alert("Please select an option before proceeding.");
      return;
    }
    if (current + 1 < totalQuestions) {
      setCurrent((prev) => prev + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    setIsSubmitting(true);
    setIsTimerRunning(false);
    const finalScore = calculateScore();
    const percentScore = Math.round((finalScore / (totalQuestions || 1)) * 100);

    const quizRecord = {
      id: "quiz_" + Date.now(),
      category: selectedCategory?.name || "Quiz",
      level: selectedLevel?.name || "Standard",
      score: percentScore,
      correctCount: finalScore,
      totalQuestions: totalQuestions,
      date: new Date().toLocaleDateString()
    };

    const existingHistory = getUserItem("quiz_history", []);
    setUserItem("quiz_history", [quizRecord, ...existingHistory]);

    const existingScores = getUserItem("quizScores", []);
    setUserItem("quizScores", [quizRecord, ...existingScores]);

    try {
      await api.post("/api/progress/quiz", {
        score: percentScore,
        strengths: ["Technical Concepts", "Problem Solving"],
        improvements: ["Speed & Precision"],
        recommendations: [
          "Practice focused topic questions regularly",
          "Retake randomized quizzes to solidify weak spots",
          "Schedule a Mock Interview for real-time interview feedback",
        ],
      });
    } catch (err) {
      console.error("Failed to save progress:", err);
    } finally {
      setIsSubmitting(false);
      setFinished(true);
    }
  };

  // 1. Topic Hub Selection Screen
  if (!selectedCategory) {
    const filteredCategories = CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="max-w-6xl mx-auto space-y-8 py-4 animate-fade-in">
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-slate-800/90 via-slate-800 to-indigo-950/80 border border-slate-700/80 rounded-2xl p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                <span>🎯 Technical & Math Quiz Hub</span>
              </div>
              <h1 className="text-3xl font-black text-white tracking-tight">
                Placement Skill Quiz Hub
              </h1>
              <p className="text-slate-400 text-sm max-w-2xl">
                Choose any technical topic or math skill and test your mastery at your preferred level: <strong className="text-emerald-400">Easy</strong>, <strong className="text-amber-400">Medium</strong>, or <strong className="text-red-400">Hard</strong>!
              </p>
            </div>

            {/* Quick Search */}
            <div className="w-full md:w-72">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search topic or skill..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-2.5 pl-10 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors shadow-inner"
                />
                <span className="absolute left-3.5 top-3 text-slate-500 text-xs">🔍</span>
              </div>
            </div>
          </div>

          {/* Global Difficulty Level Filter Selector */}
          <div className="mt-8 pt-6 border-t border-slate-700/60 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <span>📊 Select Global Level Filter:</span>
              </span>
              <span className="text-xs text-slate-400">
                Sets default difficulty for all topic quizzes
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {LEVELS.map((lvl) => {
                const isSelected = selectedLevel === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    onClick={() => setSelectedLevel(lvl.id)}
                    className={`p-3 rounded-xl border transition-all flex items-center gap-3 text-left ${
                      isSelected
                        ? "bg-indigo-600/30 border-indigo-500 text-white shadow-lg shadow-indigo-600/20 ring-2 ring-indigo-500/40"
                        : "bg-slate-900/70 border-slate-700/80 text-slate-300 hover:bg-slate-800/80 hover:border-slate-600"
                    }`}
                  >
                    <span className="text-lg">{lvl.icon}</span>
                    <div>
                      <div className="text-xs font-bold">{lvl.label}</div>
                      <div className="text-[10px] text-slate-400 leading-tight">{lvl.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => {
            const activeCardLevel = cardLevels[cat.id] || selectedLevel;

            return (
              <div
                key={cat.id}
                className="bg-slate-800/80 border border-slate-700/70 hover:border-slate-600 rounded-2xl p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} border flex items-center justify-center text-2xl shadow-inner`}
                    >
                      {cat.icon}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/90 border border-slate-700 text-slate-300">
                      {cat.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-slate-100 group-hover:text-indigo-300 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  {/* Level Pill Selector Bar on Each Card */}
                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      Difficulty Level:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {LEVELS.map((lvl) => {
                        const isSelected = activeCardLevel === lvl.id;
                        return (
                          <button
                            key={lvl.id}
                            type="button"
                            onClick={() => handleCardLevelSelect(cat.id, lvl.id)}
                            className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold border transition-all flex items-center justify-center gap-1 ${
                              isSelected
                                ? "bg-indigo-600 border-indigo-400 text-white shadow-sm"
                                : "bg-slate-900/80 border-slate-700/70 text-slate-400 hover:text-slate-200 hover:border-slate-600"
                            }`}
                          >
                            <span>{lvl.icon}</span>
                            <span className="hidden sm:inline">{lvl.label.replace("Level", "").trim()}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-700/50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                    <span>📝 {cat.questionCount} Questions</span>
                    <span className="text-slate-600">•</span>
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${getLevelBadgeClass(activeCardLevel)}`}>
                      {activeCardLevel.toUpperCase()}
                    </span>
                  </span>

                  <button
                    onClick={() => loadQuizForCategory(cat.id, activeCardLevel)}
                    className={`px-4 py-2 rounded-xl bg-gradient-to-r ${cat.gradientBtn} text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 active:scale-95`}
                  >
                    <span>Start Quiz</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Loading Quiz Questions
  if (isLoading || !quiz) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-4">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          <span className="absolute text-xl">🧠</span>
        </div>
        <p className="text-slate-400 font-medium animate-pulse text-sm">
          Generating <span className="text-indigo-400 font-bold">{selectedLevel.toUpperCase()}</span> questions for{" "}
          <span className="text-indigo-400 font-bold">{selectedCategory.toUpperCase()}</span>...
        </p>
      </div>
    );
  }

  // 3. Quiz Completion Screen
  if (finished) {
    const finalScore = calculateScore();
    const percentage = Math.round((finalScore / (totalQuestions || 1)) * 100);
    const isPassed = percentage >= 60;
    const currentCatInfo = CATEGORIES.find((c) => c.id === selectedCategory) || { name: quiz.category || "Placement Quiz" };
    const levelLabel = quiz.level || selectedLevel;

    return (
      <div className="max-w-5xl mx-auto space-y-8 py-4 animate-fade-in">
        {/* Top Summary Banner */}
        <div className="bg-gradient-to-r from-slate-800/90 via-slate-800 to-indigo-950/80 border border-slate-700/80 rounded-2xl p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping"></span>
                Completed Assessment
                <span className="text-slate-400">•</span>
                <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase ${getLevelBadgeClass(levelLabel)}`}>
                  {levelLabel}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                {currentCatInfo.name} Quiz
              </h1>
              <p className="text-slate-400 text-sm max-w-xl">
                Assessment completed! Review your performance overview, key metrics, and option breakdown below.
              </p>
            </div>

            {/* Score Circle Card */}
            <div className="flex flex-col items-center bg-slate-900/80 border border-slate-700/60 rounded-2xl p-6 shadow-inner min-w-[200px]">
              <div className="relative flex items-center justify-center">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-700"
                    fill="transparent"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    stroke="currentColor"
                    strokeWidth="8"
                    className={isPassed ? "text-emerald-500" : "text-amber-500"}
                    fill="transparent"
                    strokeDasharray={289}
                    strokeDashoffset={289 - (289 * percentage) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-black text-white">{percentage}%</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                    Accuracy
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs font-semibold text-slate-300">
                Score: <span className="text-indigo-400 text-sm font-bold">{finalScore}</span> / {totalQuestions}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-6 shadow-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xl font-bold border border-indigo-500/30">
              📊
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Difficulty Level</p>
              <p className="text-lg font-bold text-slate-100 capitalize">{levelLabel}</p>
              <p className="text-[11px] text-slate-500">Selected Level</p>
            </div>
          </div>

          <div className="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-6 shadow-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xl font-bold border border-indigo-500/30">
              ⏱️
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Time Elapsed</p>
              <p className="text-xl font-bold text-slate-100">{formatTime(secondsElapsed)}</p>
              <p className="text-[11px] text-slate-500">Avg {Math.round(secondsElapsed / (totalQuestions || 1))}s per question</p>
            </div>
          </div>

          <div className="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-6 shadow-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl font-bold border border-emerald-500/30">
              🎯
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Correct Answers</p>
              <p className="text-xl font-bold text-slate-100">{finalScore} / {totalQuestions}</p>
              <p className="text-[11px] text-emerald-400 font-medium">{totalQuestions - finalScore} incorrect</p>
            </div>
          </div>

          <div className="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-6 shadow-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center text-xl font-bold border border-purple-500/30">
              🏆
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Domain Mastery</p>
              <p className="text-lg font-bold text-slate-100">
                {percentage >= 80 ? "Expert 🌟" : percentage >= 60 ? "Proficient 👍" : "Developing 📈"}
              </p>
              <p className="text-[11px] text-slate-500">Placement Benchmark</p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
          <button
            onClick={() => setSelectedCategory(null)}
            className="px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm transition-all flex items-center gap-2"
          >
            <span>← Choose Different Topic / Level</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowReview(!showReview)}
              className="px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm transition-all flex items-center gap-2"
            >
              <span>{showReview ? "🙈 Hide Answer Breakdown" : "🔍 Review Entered Options"}</span>
            </button>

            <button
              onClick={() => loadQuizForCategory(selectedCategory, selectedLevel)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <span>🔄 Retake {selectedLevel.toUpperCase()} Quiz</span>
            </button>
          </div>
        </div>

        {/* Detailed Question Review Section with Full Option Breakdown */}
        {showReview && (
          <div className="space-y-4 pt-6 border-t border-slate-800 animate-fade-in">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <span>Detailed Option & Answer Breakdown</span>
            </h3>
            <div className="space-y-4">
              {questions.map((item, idx) => {
                const userAns = userAnswers[idx];
                const isCorrect =
                  userAns &&
                  item.answer &&
                  userAns.trim().toLowerCase() === item.answer.trim().toLowerCase();
                const itemDiff = item.difficulty || "Medium";

                return (
                  <div
                    key={idx}
                    className={`p-6 rounded-2xl border ${
                      isCorrect
                        ? "bg-slate-800/40 border-emerald-500/40"
                        : "bg-slate-800/40 border-red-500/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            Question {idx + 1}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getLevelBadgeClass(itemDiff)}`}>
                            {itemDiff}
                          </span>
                        </div>
                        <p className="text-slate-100 font-medium text-base leading-snug">{item.question}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                          isCorrect
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "bg-red-500/20 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {isCorrect ? "Correct ✓" : "Incorrect ✗"}
                      </span>
                    </div>

                    {/* All Options rendering with user choice and correct choice highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {item.options &&
                        item.options.map((opt, oIdx) => {
                          const letter = String.fromCharCode(65 + oIdx);
                          const isOptionCorrect =
                            opt.trim().toLowerCase() === item.answer.trim().toLowerCase();
                          const isUserSelected =
                            userAns && opt.trim().toLowerCase() === userAns.trim().toLowerCase();

                          let optionStyle = "bg-slate-900/60 border-slate-800 text-slate-300";
                          let badgeText = null;

                          if (isUserSelected && isOptionCorrect) {
                            optionStyle = "bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500/40";
                            badgeText = "✓ Your Answer (Correct)";
                          } else if (isUserSelected && !isOptionCorrect) {
                            optionStyle = "bg-red-950/80 border-red-500 text-red-200 ring-1 ring-red-500/40";
                            badgeText = "✗ Your Answer (Incorrect)";
                          } else if (isOptionCorrect) {
                            optionStyle = "bg-emerald-950/50 border-emerald-600/70 text-emerald-300";
                            badgeText = "✓ Correct Answer";
                          }

                          return (
                            <div
                              key={oIdx}
                              className={`p-3 rounded-xl border flex items-center justify-between transition-all ${optionStyle}`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="w-6 h-6 rounded-lg bg-slate-800/80 flex items-center justify-center font-bold text-[11px]">
                                  {letter}
                                </span>
                                <span className="font-medium text-xs">{opt}</span>
                              </div>
                              {badgeText && (
                                <span
                                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                    isOptionCorrect
                                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                                      : "bg-red-500/20 text-red-300 border border-red-500/30"
                                  }`}
                                >
                                  {badgeText}
                                </span>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 4. Active Quiz View
  const currentCatObj = CATEGORIES.find((c) => c.id === selectedCategory) || { name: quiz?.category || "Placement Quiz" };
  const levelLabel = quiz?.level || selectedLevel;

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-2">
      {/* Top Header Card with Change Category & Timer */}
      <div className="bg-slate-800/80 border border-slate-700/70 rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedCategory(null)}
              className="p-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-400 hover:text-white transition-colors"
              title="Change Quiz Topic"
            >
              ← Hub
            </button>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-white tracking-tight">
                  {currentCatObj.name}
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full border text-xs font-bold ${getLevelBadgeClass(levelLabel)}`}>
                  {levelLabel}
                </span>
              </div>
              <p className="text-slate-400 text-xs mt-0.5">
                Randomized {levelLabel} set • {totalQuestions} questions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {/* Timer Badge */}
            <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 px-4 py-2 rounded-xl text-slate-200 text-xs font-mono font-bold shadow-inner">
              <span className="text-indigo-400 animate-pulse">⏱️</span>
              <span>{formatTime(secondsElapsed)}</span>
            </div>

            {/* Answered badge */}
            <div className="bg-indigo-950/60 border border-indigo-800/50 px-3.5 py-2 rounded-xl text-indigo-300 text-xs font-semibold">
              {answeredCount}/{totalQuestions} Answered
            </div>
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-400 font-medium">
            <span>Progress ({progressPercent}%)</span>
            <span>Question {current + 1} of {totalQuestions}</span>
          </div>
          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
        {/* Question Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
              Question #{current + 1}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${getLevelBadgeClass(q.difficulty || levelLabel)}`}>
              {q.difficulty || levelLabel}
            </span>
          </div>
          <span className="text-xs text-indigo-300 font-medium flex items-center gap-1 bg-indigo-950/60 border border-indigo-800/40 px-2.5 py-0.5 rounded-full">
            <span>📈 Progressive Ramp (Q1 → Q20)</span>
          </span>
        </div>

        {/* Question Text */}
        <h2 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug mb-8">
          {q.question}
        </h2>

        {/* Options List styled as interactive Cards */}
        <div className="space-y-3 mb-8">
          {q.options &&
            q.options.map((op, index) => {
              const letter = String.fromCharCode(65 + index); // A, B, C, D
              const isSelected = userAnswers[current] === op;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSelectOption(op)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                    isSelected
                      ? "bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-600/15 ring-2 ring-indigo-500/40"
                      : "bg-slate-900/60 border-slate-700/70 text-slate-200 hover:bg-slate-700/50 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs transition-colors ${
                        isSelected
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-200"
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base font-medium">
                      {op}
                    </span>
                  </div>

                  {/* Selection Radio Circle */}
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      isSelected
                        ? "border-indigo-400 bg-indigo-600"
                        : "border-slate-600 group-hover:border-slate-400"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    )}
                  </div>
                </button>
              );
            })}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-700/80">
          <button
            type="button"
            onClick={handlePrev}
            disabled={current === 0}
            className={`px-5 py-2.5 rounded-xl border text-sm font-medium transition-all ${
              current === 0
                ? "border-slate-800 text-slate-600 bg-slate-900/50 cursor-not-allowed"
                : "border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200"
            }`}
          >
            ← Previous
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={isSubmitting}
            className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2 transform active:scale-95 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Submitting...</span>
            ) : current + 1 === totalQuestions ? (
              <span>Submit Assessment 🚀</span>
            ) : (
              <span>Next Question →</span>
            )}
          </button>
        </div>
      </div>

      {/* Quick Jump Question Matrix Palette */}
      <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-5 shadow-lg">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Question Matrix (Jump to Question)
        </p>
        <div className="flex flex-wrap gap-2">
          {questions.map((_, idx) => {
            const isCurrent = idx === current;
            const isAnswered = userAnswers[idx] !== undefined;

            return (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-9 h-9 rounded-xl font-semibold text-xs transition-all flex items-center justify-center ${
                  isCurrent
                    ? "bg-indigo-600 text-white ring-2 ring-indigo-400 shadow-md shadow-indigo-600/30 scale-105"
                    : isAnswered
                    ? "bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 hover:bg-indigo-900/80"
                    : "bg-slate-900/80 border border-slate-700/60 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
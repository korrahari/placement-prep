import React, { useState, useEffect, useRef } from "react";
import api from "../services/api";
import { getUserItem, setUserItem } from "../utils/userStorage";

const ROLES = [
  { id: "fullstack", name: "Full-Stack Developer", icon: "💻", desc: "Covers Frontend, Backend, Database, and System Architecture" },
  { id: "frontend", name: "Frontend Engineer", icon: "🎨", desc: "React, JavaScript, CSS, Performance, and Web Architecture" },
  { id: "backend", name: "Backend & Node.js", icon: "⚙️", desc: "Node.js, Databases, Microservices, APIs, and Async Processing" },
  { id: "dsa", name: "DSA & Core Technical", icon: "🧩", desc: "Data Structures, Algorithms, Arrays, Trees, and Dynamic Programming" },
  { id: "hr", name: "HR & Behavioral", icon: "🤝", desc: "Conflict Resolution, Team Dynamics, Situational, and Career Goals" }
];

const LEVELS = [
  { id: "entry", name: "Entry Level (0-2 Yrs)", color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30" },
  { id: "mid", name: "Mid Level (2-5 Yrs)", color: "from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30" },
  { id: "senior", name: "Senior Architect (5+ Yrs)", color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30" }
];

export default function MockInterview() {
  // Navigation & Config State
  const [interviewState, setInterviewState] = useState("setup"); // 'setup' | 'in_progress' | 'completed'
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [selectedLevel, setSelectedLevel] = useState(LEVELS[0]);

  // Interview Questions & Answers
  const [data, setData] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Typewriter & Audio States
  const [typingText, setTypingText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Timer & Analytics
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);
  const recognitionRef = useRef(null);

  // Results State
  const [technicalScore, setTechnicalScore] = useState(0);
  const [communication, setCommunication] = useState("");
  const [technicalLevel, setTechnicalLevel] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  // Fetch Interview Questions from Backend
  const startInterview = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/mock/generate?t=" + Date.now());
      
      const loadedData = res.data || {
        totalQuestions: 10,
        questions: [
          "Tell me about yourself and your technical background.",
          "What is the difference between cluster and worker threads in Node.js?",
          "How do you optimize slow database queries in production?",
          "Explain React Virtual DOM and reconciliation mechanism.",
          "Describe a challenging technical problem you solved recently.",
          "What are ACID properties in database management systems?",
          "How do you handle microservice authentication using JWT?",
          "What is the difference between process and thread?",
          "How do you handle tight project deadlines under pressure?",
          "Why should we hire you for this role?"
        ]
      };

      setData(loadedData);
      setCurrent(0);
      setAnswer("");
      setAnswers([]);
      setTimer(0);
      setShowHint(false);
      setInterviewState("in_progress");
      setLoading(false);
    } catch (err) {
      console.error("Error loading interview:", err);
      // Fallback mock data if server fails
      setData({
        subject: selectedRole.name,
        difficulty: selectedLevel.name,
        totalQuestions: 5,
        questions: [
          "Tell me about yourself and your technical background.",
          "What is the difference between cluster and worker threads in Node.js?",
          "How do you optimize slow database queries in production?",
          "Explain React Virtual DOM and reconciliation mechanism.",
          "Describe a challenging technical problem you solved recently."
        ]
      });
      setCurrent(0);
      setAnswer("");
      setAnswers([]);
      setTimer(0);
      setShowHint(false);
      setInterviewState("in_progress");
      setLoading(false);
    }
  };

  // Timer Effect
  useEffect(() => {
    if (interviewState === "in_progress") {
      timerRef.current = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [interviewState]);

  // Format Elapsed Time MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Typewriter & Audio Effect on Question Change
  const currentQuestionText = data?.questions?.[current] || "";

  useEffect(() => {
    if (interviewState !== "in_progress" || !currentQuestionText) return;

    // Reset Typewriter
    setTypingText("");
    setIsTyping(true);
    setShowHint(false);

    let charIndex = 0;
    const speed = 25; // ms per char

    const interval = setInterval(() => {
      if (charIndex < currentQuestionText.length) {
        setTypingText(currentQuestionText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        setTypingText(currentQuestionText);
        setIsTyping(false);
        clearInterval(interval);
      }
    }, speed);

    // Speak question via Text-to-Speech if enabled
    if (ttsEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // Stop any active speech
      const utterance = new SpeechSynthesisUtterance(currentQuestionText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }

    return () => {
      clearInterval(interval);
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [current, interviewState, currentQuestionText, ttsEnabled]);

  // Skip Typewriter Animation immediately
  const skipTypewriter = () => {
    setTypingText(currentQuestionText);
    setIsTyping(false);
  };

  // Speech-to-Text Voice Dictation handler
  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in your browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    if (isVoiceListening) {
      recognitionRef.current?.stop();
      setIsVoiceListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsVoiceListening(true);
      };

      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setAnswer((prev) => (prev ? prev + " " + transcript : transcript));
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsVoiceListening(false);
      };

      recognition.onend = () => {
        setIsVoiceListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error("Failed to start voice recognition:", err);
      setIsVoiceListening(false);
    }
  };

  // Move to next question or submit interview
  const handleNextQuestion = () => {
    if (isVoiceListening) {
      recognitionRef.current?.stop();
      setIsVoiceListening(false);
    }

    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    setAnswer("");

    if (current + 1 === data.totalQuestions) {
      finishInterview(newAnswers);
    } else {
      setCurrent((prev) => prev + 1);
    }
  };

  // Calculate detailed performance & finish
  const finishInterview = (finalAnswers = answers) => {
    const allText = finalAnswers.join(" ").trim();
    const wordCount = allText ? allText.split(/\s+/).length : 0;
    const avgWordsPerAns = Math.round(wordCount / (data?.totalQuestions || 1));

    let score = 5;
    if (avgWordsPerAns > 40) score = 9;
    else if (avgWordsPerAns > 25) score = 8;
    else if (avgWordsPerAns > 15) score = 7;
    else if (avgWordsPerAns > 8) score = 6;

    setTechnicalScore(score);

    let comm = "Needs Improvement";
    if (avgWordsPerAns > 30) comm = "Excellent & Articulate";
    else if (avgWordsPerAns > 15) comm = "Clear & Concise";

    setCommunication(comm);

    let tech = "Basic";
    if (score >= 8) tech = "Advanced & Comprehensive";
    else if (score >= 6) tech = "Proficient";

    setTechnicalLevel(tech);

    const rec = [];
    if (avgWordsPerAns < 20) {
      rec.push("Elaborate further using the STAR method (Situation, Task, Action, Result).");
      rec.push("Provide concrete code examples or technical architectural decisions.");
    } else {
      rec.push("Great answer depth! Keep practicing key algorithm trade-offs.");
    }
    rec.push("Practice system architecture diagrams for complex scenarios.");
    rec.push("Review database indexing and thread synchronization principles.");

    setRecommendations(rec);

    // Save user progress per user in userStorage
    const existingMocks = getUserItem("mock_interviews", []);
    const newRecord = {
      id: "mock_" + Date.now(),
      role: selectedRole.name,
      level: selectedLevel.name,
      score: score * 10,
      communication: comm,
      date: new Date().toLocaleDateString()
    };
    setUserItem("mock_interviews", [newRecord, ...existingMocks]);

    // Save user progress back to backend
    api.post("/api/progress/interview", {
      score: score * 10,
      strengths: ["Communication", "Technical Structure"],
      improvements: rec,
      recommendations: rec
    }).catch((err) => console.log("Progress saved locally:", err));

    setInterviewState("completed");
  };

  // Helper for generating dynamic AI Hint
  const getAiHint = () => {
    const q = currentQuestionText.toLowerCase();
    if (q.includes("cluster") || q.includes("worker") || q.includes("node")) {
      return "💡 Key points to mention: Cluster module spawns multiple OS processes to leverage multiple CPU cores (IPC communication). Worker Threads share memory using ArrayBuffers for heavy CPU operations in a single process.";
    } else if (q.includes("query") || q.includes("database") || q.includes("sql")) {
      return "💡 Key points to mention: EXPLAIN analyze, DB indexing, connection pooling, avoiding SELECT *, avoiding N+1 query problems, and caching with Redis.";
    } else if (q.includes("react") || q.includes("dom") || q.includes("virtual")) {
      return "💡 Key points to mention: In-memory lightweight copy of real DOM, Diffing algorithm (O(n)), Reconciliation process, batching updates, and avoiding costly real DOM layout recalculations.";
    } else if (q.includes("acid")) {
      return "💡 Key points to mention: Atomicity (all or nothing), Consistency (valid state rules), Isolation (concurrent transactions), Durability (persisted to disk).";
    } else if (q.includes("yourself") || q.includes("background")) {
      return "💡 Key points to mention: Present role & passion -> Key engineering achievements -> Technical skill highlights -> Why this role excites you.";
    }
    return "💡 Key points to mention: Structure your response cleanly, state trade-offs, mention real-world examples, and conclude with the impact of your solution.";
  };

  // Word count styling
  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  // ----------------------------------------------------
  // RENDER SCREEN 1: INTERVIEW SETUP & ROLE SELECTOR
  // ----------------------------------------------------
  if (interviewState === "setup") {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-10 flex flex-col items-center justify-center">
        <div className="max-w-4xl w-full bg-slate-800/80 border border-slate-700/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl space-y-8">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-sm font-semibold">
              <span>🎙️ AI Technical Mock Interviewer</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Elevate Your Interview Readiness
            </h1>
            <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
              Simulate a real-time technical & HR interview. Experience live AI question typing, voice response dictation, audio question reading, and instant performance metrics.
            </p>
          </div>

          {/* Select Category */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              1. Select Interview Focus Area
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    selectedRole.id === role.id
                      ? "bg-violet-600/20 border-violet-500 ring-2 ring-violet-500/50 shadow-lg shadow-violet-500/10"
                      : "bg-slate-900/60 border-slate-700/70 hover:border-slate-500 hover:bg-slate-800"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{role.icon}</span>
                    <span className="font-semibold text-white">{role.name}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{role.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Select Difficulty Level */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              2. Target Experience Level
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {LEVELS.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setSelectedLevel(level)}
                  className={`p-4 rounded-2xl border text-center transition-all ${
                    selectedLevel.id === level.id
                      ? "bg-indigo-600/20 border-indigo-500 ring-2 ring-indigo-500/50"
                      : "bg-slate-900/60 border-slate-700/70 hover:border-slate-500"
                  }`}
                >
                  <span className="font-medium text-white block">{level.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-700/60">
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span> 10 Technical Questions
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-400"></span> Live Typewriter
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span> Voice Input Ready
              </span>
            </div>

            <button
              onClick={startInterview}
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-base shadow-lg shadow-violet-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
                  <span>Generating Session...</span>
                </>
              ) : (
                <>
                  <span>Start Mock Interview</span>
                  <span className="text-lg">🚀</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER SCREEN 2: IN-PROGRESS INTERVIEW ROOM
  // ----------------------------------------------------
  if (interviewState === "in_progress") {
    const progressPercent = Math.round(((current + 1) / (data?.totalQuestions || 10)) * 100);

    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center">
        <div className="max-w-5xl w-full bg-slate-800/90 border border-slate-700/80 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          
          {/* Top Bar Navigation & Info */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-700/60 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-xl">
                🤖
              </div>
              <div>
                <h2 className="font-bold text-white text-base sm:text-lg flex items-center gap-2">
                  AI Lead Technical Recruiter
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                    Live Session
                  </span>
                </h2>
                <p className="text-xs text-slate-400">
                  Topic: <span className="text-slate-200 font-medium">{selectedRole.name}</span> • Level: <span className="text-slate-200 font-medium">{selectedLevel.name}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              {/* Session Timer */}
              <div className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700 font-mono text-sm text-slate-300 flex items-center gap-2">
                <span className="text-amber-400 animate-pulse">⏱️</span>
                <span>{formatTime(timer)}</span>
              </div>

              {/* Text-to-Speech Toggle */}
              <button
                onClick={() => setTtsEnabled(!ttsEnabled)}
                title={ttsEnabled ? "Mute AI Audio" : "Enable AI Audio"}
                className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all flex items-center gap-1.5 ${
                  ttsEnabled
                    ? "bg-violet-600/20 border-violet-500/50 text-violet-300 hover:bg-violet-600/30"
                    : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
                }`}
              >
                <span>{ttsEnabled ? "🔊 Voice ON" : "🔇 Voice Muted"}</span>
              </button>

              {/* Exit/Reset */}
              <button
                onClick={() => {
                  if (confirm("Are you sure you want to end the current interview session?")) {
                    setInterviewState("setup");
                  }
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-rose-500/20 hover:border-rose-500/40 hover:text-rose-300 text-slate-400 text-xs font-medium transition-all"
              >
                Exit
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-400">
              <span>QUESTION {current + 1} OF {data?.totalQuestions || 10}</span>
              <span>{progressPercent}% COMPLETED</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-700/50">
              <div
                className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* AI Interviewer Audio Visualizer & Question Box */}
          <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5 sm:p-6 space-y-4 relative overflow-hidden shadow-inner">
            
            {/* Visualizer Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-ping"></span>
                <span className="text-xs font-bold text-violet-400 uppercase tracking-wide">
                  {isTyping ? "AI Interviewer Speaking..." : "Awaiting Candidate Response"}
                </span>
              </div>

              {/* Animated Equalizer Sound Waves */}
              {isTyping && (
                <div className="flex items-end gap-1 h-5">
                  <span className="w-1 bg-violet-400 rounded-full animate-soundwave-1"></span>
                  <span className="w-1 bg-indigo-400 rounded-full animate-soundwave-2"></span>
                  <span className="w-1 bg-purple-400 rounded-full animate-soundwave-3"></span>
                  <span className="w-1 bg-violet-400 rounded-full animate-soundwave-4"></span>
                  <span className="w-1 bg-indigo-400 rounded-full animate-soundwave-5"></span>
                </div>
              )}

              {isTyping && (
                <button
                  onClick={skipTypewriter}
                  className="text-xs text-slate-400 hover:text-white underline underline-offset-2"
                >
                  Reveal Question ⏩
                </button>
              )}
            </div>

            {/* Clear Typewriter Question Output */}
            <div className="min-h-[70px] flex items-center">
              <p className="text-lg sm:text-xl font-medium text-white leading-relaxed font-sans tracking-wide">
                {typingText}
                {isTyping && <span className="inline-block w-2 h-5 ml-1 bg-violet-400 animate-blink"></span>}
              </p>
            </div>
          </div>

          {/* Candidate Response Workspace */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <span>📝 Your Candidate Response</span>
                {isVoiceListening && (
                  <span className="text-xs text-rose-400 animate-pulse font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span> Listening to Voice...
                  </span>
                )}
              </label>

              <div className="flex items-center gap-3">
                {/* Word Count Indicator */}
                <span
                  className={`text-xs px-2.5 py-1 rounded-md font-semibold ${
                    wordCount > 30
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                      : wordCount > 10
                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                      : "bg-slate-800 text-slate-400 border border-slate-700"
                  }`}
                >
                  {wordCount} Words {wordCount < 15 ? "(Aim for 20+ words)" : "(Good Length)"}
                </span>

                {/* AI Hint Button */}
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="text-xs text-amber-400 hover:text-amber-300 underline underline-offset-2 flex items-center gap-1 font-medium"
                >
                  <span>💡 {showHint ? "Hide Key Hints" : "AI Hint"}</span>
                </button>
              </div>
            </div>

            {/* AI Key Hint Expandable */}
            {showHint && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-relaxed animate-fadeIn">
                {getAiHint()}
              </div>
            )}

            {/* Clear Textarea with Focused Styling */}
            <div className="relative">
              <textarea
                rows="6"
                value={answer}
                placeholder="Type your response clearly here, or click '🎙️ Speak Answer' to dictate using your microphone..."
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 rounded-2xl p-4 text-white text-base placeholder-slate-500 outline-none resize-none transition-all shadow-inner leading-relaxed"
              />

              {answer && (
                <button
                  onClick={() => setAnswer("")}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white text-xs transition-all"
                  title="Clear input"
                >
                  🧹 Clear
                </button>
              )}
            </div>
          </div>

          {/* Clear & Professional Action Toolbar Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-700/60">
            
            {/* Left Controls: Voice Input & Clear */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={toggleVoiceInput}
                className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl border font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                  isVoiceListening
                    ? "bg-rose-600/30 border-rose-500 text-rose-300 animate-pulse ring-2 ring-rose-500/40"
                    : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200"
                }`}
              >
                <span>{isVoiceListening ? "🔴 Stop Recording" : "🎙️ Speak Answer"}</span>
              </button>

              <button
                onClick={() => setAnswer("")}
                disabled={!answer}
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed font-medium text-sm transition-all"
              >
                Reset
              </button>
            </div>

            {/* Right Controls: Skip & Next Button */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => {
                  setAnswer("[Skipped Question]");
                  handleNextQuestion();
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm font-medium transition-all"
              >
                Skip Question
              </button>

              <button
                onClick={handleNextQuestion}
                className="flex-1 sm:flex-none px-7 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-violet-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>
                  {current + 1 === data?.totalQuestions ? "Finish Interview 🏆" : "Submit & Next Question ➡️"}
                </span>
              </button>
            </div>

          </div>

        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER SCREEN 3: POST-INTERVIEW ANALYTICS REPORT
  // ----------------------------------------------------
  if (interviewState === "completed") {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-10 flex flex-col items-center justify-center">
        <div className="max-w-4xl w-full bg-slate-800/90 border border-slate-700/80 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl space-y-8">
          
          {/* Header Badge */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-semibold">
              <span>✅ Mock Interview Completed</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white">
              AI Evaluation & Performance Summary
            </h1>
            <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto">
              Role: <span className="text-white font-medium">{selectedRole.name}</span> • Total Questions: <span className="text-white font-medium">{data?.totalQuestions || 10}</span>
            </p>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* AI Score */}
            <div className="bg-slate-900/80 border border-slate-700/70 p-6 rounded-2xl text-center space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall AI Score</span>
              <div className="text-4xl font-extrabold text-violet-400">{technicalScore} / 10</div>
              <span className="text-xs text-emerald-400 font-medium">
                {technicalScore >= 8 ? "🌟 Outstanding Performance" : technicalScore >= 6 ? "👍 Competent Candidate" : "⚠️ Needs Refinement"}
              </span>
            </div>

            {/* Communication */}
            <div className="bg-slate-900/80 border border-slate-700/70 p-6 rounded-2xl text-center space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Communication Clarity</span>
              <div className="text-xl font-bold text-indigo-300">{communication}</div>
              <span className="text-xs text-slate-400">Response articulation and depth</span>
            </div>

            {/* Technical Level */}
            <div className="bg-slate-900/80 border border-slate-700/70 p-6 rounded-2xl text-center space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Technical Mastery</span>
              <div className="text-xl font-bold text-purple-300">{technicalLevel}</div>
              <span className="text-xs text-slate-400">Core engineering principles</span>
            </div>

          </div>

          {/* Recommended Action Topics */}
          <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span>🎯 Key Action Items & Improvement Topics</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recommendations.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-200 text-sm">
                  <span className="text-violet-400 font-bold">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-700/60">
            <button
              onClick={() => setInterviewState("setup")}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all"
            >
              ⚙️ Change Interview Options
            </button>

            <button
              onClick={startInterview}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-base shadow-lg shadow-violet-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Retake Mock Interview</span>
              <span>🔄</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  return null;
}
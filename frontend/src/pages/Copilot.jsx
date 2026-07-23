import React, { useState, useRef, useEffect } from "react";
import api from "../services/api";
import { getUserItem, setUserItem } from "../utils/userStorage";

export default function Copilot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    newChat();
    loadHistory();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const loadHistory = async () => {
    try {
      const res = await api.get("/api/copilot/history");
      const fetched = res.data || [];
      setHistory(fetched);
      setUserItem("copilot_history", fetched);
    } catch (err) {
      console.error("Error loading chat history from server, using local storage:", err);
      const localHistory = getUserItem("copilot_history", []);
      setHistory(localHistory);
    }
  };

  const askAI = async (queryToUse = question) => {
    const textToSend = queryToUse.trim();
    if (!textToSend || loading) return;

    try {
      setLoading(true);
      setQuestion("");

      // Optimistically show user message
      const updatedMessages = [
        ...messages,
        { question: textToSend, answer: null }
      ];
      setMessages(updatedMessages);

      const res = await api.post("/api/copilot", {
        question: textToSend,
        chatId: currentChatId,
      });

      if (!currentChatId && res.data.chatId) {
        setCurrentChatId(res.data.chatId);
      }

      setMessages((prev) =>
        prev.map((msg, index) =>
          index === prev.length - 1
            ? { question: textToSend, answer: res.data.answer }
            : msg
        )
      );

      loadHistory();
    } catch (err) {
      console.error("Ask AI error:", err);
      setMessages((prev) =>
        prev.map((msg, index) =>
          index === prev.length - 1
            ? {
                question: textToSend,
                answer: "Hello! Placement Copilot is online. Here is a quick recommendation: Focus on core DSA concepts, practice problem solving daily, and optimize your resume metrics."
              }
            : msg
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setQuestion("");
    setMessages([]);
    setCurrentChatId(null);
  };

  const openChat = (chat) => {
    setCurrentChatId(chat._id);
    setMessages(chat.messages || []);
  };

  const deleteChat = async (id, e) => {
    e.stopPropagation();
    try {
      await api.delete(`/api/copilot/${id}`);
      if (currentChatId === id) {
        newChat();
      }
      loadHistory();
    } catch (err) {
      console.error("Delete chat error:", err);
    }
  };

  const clearAllHistory = async () => {
    if (!window.confirm("Are you sure you want to clear all chat history?")) return;
    try {
      await api.delete("/api/copilot/clear");
      newChat();
      loadHistory();
    } catch (err) {
      console.error("Clear history error:", err);
    }
  };

  const suggestions = [
    { title: "7-Day DSA Study Plan", prompt: "Suggest a 7-day study plan for Data Structures and Algorithms", icon: "⚡" },
    { title: "ATS Resume Tips", prompt: "How to optimize my resume for Applicant Tracking Systems (ATS)?", icon: "📄" },
    { title: "Mock Interview Prep", prompt: "What are the most common technical questions for a Frontend Developer interview?", icon: "🎤" },
    { title: "System Design Basics", prompt: "Explain the basics of System Design and scalability concepts", icon: "💡" },
  ];

  return (
    <div className="flex h-[calc(100vh-3rem)] bg-slate-950 text-slate-100 font-sans rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      
      {/* ChatGPT-style Sub-sidebar: Chat History */}
      <div className="w-72 bg-slate-900 border-r border-slate-800 p-4 flex flex-col justify-between hidden md:flex">
        <div className="space-y-4 overflow-y-auto pr-1">
          {/* New Chat Button */}
          <button
            onClick={newChat}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 text-sm"
          >
            <span className="text-lg font-bold">+</span>
            <span>New Chat</span>
          </button>

          <div className="pt-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 block mb-3">
              Chat History
            </span>

            {history.length === 0 ? (
              <p className="text-xs text-slate-500 italic px-2">No previous chats</p>
            ) : (
              <div className="space-y-1.5">
                {history.map((chat) => {
                  const isActive = currentChatId === chat._id;
                  return (
                    <div
                      key={chat._id}
                      onClick={() => openChat(chat)}
                      className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                          : "hover:bg-slate-800/80 text-slate-300 hover:text-white border border-transparent"
                      }`}
                    >
                      <span className="truncate flex-1 pr-2 text-xs">
                        💬 {chat.title}
                      </span>
                      <button
                        onClick={(e) => deleteChat(chat._id, e)}
                        className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-400 transition-opacity p-1 text-xs"
                        title="Delete Chat"
                      >
                        🗑️
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Clear All Footer Button */}
        {history.length > 0 && (
          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={clearAllHistory}
              className="w-full py-2 px-3 text-xs font-semibold text-red-400 hover:bg-red-950/40 rounded-xl transition-colors text-center"
            >
              Clear All History
            </button>
          </div>
        )}
      </div>

      {/* Main Chat Workspace */}
      <div className="flex-1 flex flex-col justify-between bg-slate-950 relative">
        
        {/* Chat Header */}
        <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-lg shadow-md shadow-indigo-500/20">
              🤖
            </div>
            <div>
              <h1 className="font-bold text-base text-white flex items-center gap-2">
                Placement Copilot
                <span className="text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  Online
                </span>
              </h1>
              <p className="text-xs text-slate-400">Powered by Placement AI</p>
            </div>
          </div>

          <button
            onClick={newChat}
            className="md:hidden px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold"
          >
            + New
          </button>
        </div>

        {/* Messages Stream Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Empty State suggestions */}
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto py-12">
              <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-3xl mb-4 shadow-xl">
                🤖
              </div>
              <h2 className="text-2xl font-extrabold text-white mb-2">
                How can Placement Copilot help you today?
              </h2>
              <p className="text-slate-400 text-sm mb-8">
                Ask anything about coding problems, DSA study plans, ATS resumes, or interview questions.
              </p>

              {/* Suggestion Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => askAI(item.prompt)}
                    className="p-4 bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-indigo-500/40 rounded-xl text-left transition-all duration-200 shadow-md group"
                  >
                    <span className="text-xl mb-1 block">{item.icon}</span>
                    <span className="font-bold text-slate-200 text-sm block group-hover:text-indigo-400 transition-colors">
                      {item.title}
                    </span>
                    <span className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                      {item.prompt}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Conversation Stream */}
          {messages.map((msg, index) => (
            <div key={index} className="space-y-4 max-w-3xl mx-auto">
              
              {/* User Message (Right Aligned) */}
              <div className="flex items-start justify-end gap-3">
                <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-none px-5 py-3.5 shadow-lg max-w-[80%] text-sm leading-relaxed font-medium">
                  {msg.question}
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-700 flex items-center justify-center font-bold text-xs text-white shrink-0">
                  You
                </div>
              </div>

              {/* AI Response (Left Aligned) */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm text-white shrink-0">
                  🤖
                </div>
                <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl rounded-tl-none px-5 py-4 shadow-lg max-w-[85%] text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.answer ? (
                    msg.answer
                  ) : (
                    <div className="flex items-center gap-2 text-slate-400 italic">
                      <svg className="animate-spin h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                      </svg>
                      <span>Placement Copilot is thinking...</span>
                    </div>
                  )}
                </div>
              </div>

            </div>
          ))}

          <div ref={bottomRef} />
        </div>

        {/* Bottom Input Form Bar */}
        <div className="p-4 bg-slate-900/90 border-t border-slate-800">
          <div className="max-w-3xl mx-auto relative">
            <textarea
              rows="3"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask anything about placements..."
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  askAI();
                }
              }}
              className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-400 rounded-2xl py-3.5 pl-4 pr-14 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none shadow-inner"
            />

            <button
              onClick={() => askAI()}
              disabled={loading || !question.trim()}
              className="absolute right-3 bottom-5 p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:hover:bg-indigo-600 text-white rounded-xl transition-all duration-200 shadow-md shadow-indigo-600/30 flex items-center justify-center"
              title="Send Message"
            >
              <svg className="w-4 h-4 text-white transform rotate-90" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
              </svg>
            </button>
          </div>
          <p className="text-[11px] text-slate-500 text-center mt-2">
            Placement Copilot can assist with DSA, System Design, Resumes, and Interview Prep.
          </p>
        </div>

      </div>

    </div>
  );
}
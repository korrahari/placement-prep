import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (emailToUse = email, passwordToUse = password) => {
    setError("");
    setLoading(true);

    try {
      const r = await api.post("/api/auth/login", {
        email: emailToUse,
        password: passwordToUse,
      });

      localStorage.setItem("token", r.data.token);
      localStorage.setItem("user", JSON.stringify(r.data.user));
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed. Please check credentials.");
    } finally {
      setLoading(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }
    handleLogin(email, password);
  };

  const handleQuickDemo = (role) => {
    if (role === "admin") {
      setEmail("admin@example.com");
      setPassword("Admin@123");
      handleLogin("admin@example.com", "Admin@123");
    } else {
      setEmail("student@example.com");
      setPassword("Student@123");
      handleLogin("student@example.com", "Student@123");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden text-slate-100">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-4xl bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 relative z-10">
        
        {/* Left Hero Section */}
        <div className="bg-gradient-to-br from-indigo-900/50 via-slate-900 to-blue-950/60 p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800/80">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/30">
                🚀
              </div>
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-indigo-400 to-blue-300 bg-clip-text text-transparent">
                PlacementPrep
              </span>
            </div>

            <h2 className="text-3xl font-bold mb-4 leading-tight">
              Master Your Tech Career Prep
            </h2>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Access 1500+ curated DSA coding questions, AI Resume Builder, ATS Analyzer, Mock Interviews, and Quiz challenges all in one platform.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-300">
                <span className="text-indigo-400 font-bold">✓</span> Real-time Monaco Code Runner
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <span className="text-indigo-400 font-bold">✓</span> Groq AI Placement Copilot
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <span className="text-indigo-400 font-bold">✓</span> ATS Score & Resume Optimization
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/60 text-xs text-slate-500">
            © 2026 PlacementPrep • Built for Engineers
          </div>
        </div>

        {/* Right Form Section */}
        <div className="p-8 flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-1">Welcome Back</h3>
            <p className="text-slate-400 text-sm">Sign in to your PlacementPrep account</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-950/60 border border-red-800/80 rounded-xl text-red-200 text-sm flex items-center justify-between">
              <span>{error}</span>
              <button onClick={() => setError("")} className="text-red-400 hover:text-white font-bold ml-2">✕</button>
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 focus:border-indigo-500 focus:outline-none text-white text-sm transition-all duration-200"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Password
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 focus:border-indigo-500 focus:outline-none text-white text-sm transition-all duration-200 pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs px-2 py-1"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/25 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                  <span>Signing In...</span>
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Quick Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">
              Quick Demo Access
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleQuickDemo("admin")}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-medium text-slate-200 transition-colors text-center"
              >
                👑 Demo Admin
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo("student")}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-medium text-slate-200 transition-colors text-center"
              >
                🎓 Demo Student
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-400">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
              Create Account
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
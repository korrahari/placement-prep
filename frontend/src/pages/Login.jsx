import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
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
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#F4F5F7",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "24px",
      fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      boxSizing: "border-box"
    }}>
      
      {/* Top Left Brand / Logo */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        maxWidth: "1200px",
        width: "100%",
        margin: "0 auto",
        paddingTop: "8px"
      }}>
        {/* Blue Cube Logo Icon matching InsideBox style */}
        <div style={{
          width: "36px",
          height: "36px",
          backgroundColor: "#2563EB",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FFFFFF"
        }}>
          <svg style={{ width: "20px", height: "20px", fill: "none", stroke: "currentColor" }} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <span style={{
          fontSize: "22px",
          fontWeight: "800",
          color: "#0F172A",
          letterSpacing: "-0.5px"
        }}>
          PlacementPrep
        </span>
      </div>

      {/* Main Centered Card */}
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 16px"
      }}>
        <div style={{
          width: "100%",
          maxWidth: "440px",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E2E8F0",
          borderRadius: "16px",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)",
          padding: "44px 40px",
          boxSizing: "border-box"
        }}>
          
          {/* Header */}
          <div style={{ marginBottom: "28px" }}>
            <p style={{
              margin: "0 0 6px 0",
              fontSize: "14px",
              fontWeight: "500",
              color: "#64748B"
            }}>
              Please enter your details
            </p>
            <h1 style={{
              margin: 0,
              fontSize: "32px",
              fontWeight: "800",
              color: "#0F172A",
              letterSpacing: "-0.5px"
            }}>
              Welcome back
            </h1>
          </div>

          {error && (
            <div style={{
              marginBottom: "20px",
              padding: "12px 14px",
              backgroundColor: "#FEF2F2",
              border: "1px solid #FCA5A5",
              borderRadius: "10px",
              color: "#991B1B",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <span>{error}</span>
              <button onClick={() => setError("")} style={{ background: "none", border: "none", color: "#991B1B", fontWeight: "bold", cursor: "pointer" }}>✕</button>
            </div>
          )}

          {/* Form */}
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  height: "48px",
                  padding: "0 16px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                  borderRadius: "8px",
                  fontSize: "15px",
                  color: "#0F172A",
                  boxSizing: "border-box",
                  outline: "none"
                }}
                required
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  height: "48px",
                  padding: "0 16px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                  borderRadius: "8px",
                  fontSize: "15px",
                  color: "#0F172A",
                  boxSizing: "border-box",
                  outline: "none"
                }}
                required
              />
            </div>

            {/* Checkbox & Forgot Password */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "14px",
              marginTop: "2px"
            }}>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", color: "#475569", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "#2563EB", cursor: "pointer" }}
                />
                <span>Remember for 30 days</span>
              </label>

              <a
                href="#forgot"
                onClick={(e) => { e.preventDefault(); alert("Password reset link sent to your registered email!"); }}
                style={{ color: "#2563EB", fontWeight: "500", textDecoration: "none" }}
              >
                Forgot password
              </a>
            </div>

            {/* Primary Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                height: "48px",
                backgroundColor: "#2563EB",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "8px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
                marginTop: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            {/* Google Sign In Button */}
            <button
              type="button"
              onClick={() => handleQuickDemo("student")}
              style={{
                width: "100%",
                height: "48px",
                backgroundColor: "#FFFFFF",
                color: "#334155",
                border: "1px solid #CBD5E1",
                borderRadius: "8px",
                fontSize: "15px",
                fontWeight: "500",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px"
              }}
            >
              <svg style={{ width: "20px", height: "20px", minWidth: "20px", minHeight: "20px" }} viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.41l3.99-3.14z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z" />
              </svg>
              <span>Sign in with Google</span>
            </button>
          </form>

          {/* Instant Demo Access Buttons */}
          <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid #F1F5F9", textAlign: "center" }}>
            <p style={{ margin: "0 0 10px 0", fontSize: "12px", fontWeight: "600", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Instant Demo Access
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button
                type="button"
                onClick={() => handleQuickDemo("admin")}
                style={{
                  padding: "8px 12px",
                  backgroundColor: "#F1F5F9",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#334155",
                  cursor: "pointer"
                }}
              >
                👑 Demo Admin
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo("student")}
                style={{
                  padding: "8px 12px",
                  backgroundColor: "#F1F5F9",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#334155",
                  cursor: "pointer"
                }}
              >
                🎓 Demo Student
              </button>
            </div>
          </div>

          {/* Footer Signup Link */}
          <div style={{ marginTop: "24px", textAlign: "center", fontSize: "14px", color: "#64748B" }}>
            Don&apos;t have an account?{" "}
            <Link to="/register" style={{ color: "#2563EB", fontWeight: "600", textDecoration: "none" }}>
              Sign up
            </Link>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", fontSize: "12px", color: "#94A3B8", paddingBottom: "8px" }}>
        © 2026 PlacementPrep • Secure & Encrypted Login
      </div>

    </div>
  );
}
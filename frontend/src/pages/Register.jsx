import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      setLoading(true);

      const r = await api.post("/api/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("token", r.data.token);
      localStorage.setItem("user", JSON.stringify(r.data.user));

      setSuccess("Account registered successfully! Redirecting...");
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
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
              Create your free account
            </p>
            <h1 style={{
              margin: 0,
              fontSize: "32px",
              fontWeight: "800",
              color: "#0F172A",
              letterSpacing: "-0.5px"
            }}>
              Get started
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

          {success && (
            <div style={{
              marginBottom: "20px",
              padding: "12px 14px",
              backgroundColor: "#ECFDF5",
              border: "1px solid #A7F3D0",
              borderRadius: "10px",
              color: "#065F46",
              fontSize: "14px"
            }}>
              {success}
            </div>
          )}

          {/* Form */}
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                placeholder="Create a password"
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

            {/* Primary Action Button */}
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
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          {/* Footer Signup Link */}
          <div style={{ marginTop: "28px", textAlign: "center", fontSize: "14px", color: "#64748B" }}>
            Already have an account?{" "}
            <Link to="/" style={{ color: "#2563EB", fontWeight: "600", textDecoration: "none" }}>
              Sign in
            </Link>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", fontSize: "12px", color: "#94A3B8", paddingBottom: "8px" }}>
        © 2026 PlacementPrep • Terms & Privacy
      </div>

    </div>
  );
}
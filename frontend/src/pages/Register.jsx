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

  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmail, setGoogleEmail] = useState("student@google.com");
  const [googleName, setGoogleName] = useState("Google Student");

  React.useEffect(() => {
    if (localStorage.getItem("token")) {
      window.location.href = "/dashboard";
    }

    const handleMessage = (event) => {
      if (event.origin !== window.location.origin) return;
      if (event.data && event.data.type === "GOOGLE_AUTH_SUCCESS") {
        handleGoogleAuth(event.data.payload);
      }
    };
    window.addEventListener("message", handleMessage);

    const initGIS = () => {
      const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
      if (window.google?.accounts?.id && clientId) {
        try {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: (response) => {
              if (response.credential) {
                handleGoogleAuth({ credential: response.credential });
              }
            },
          });

          const btnDiv = document.getElementById("google-gis-btn");
          if (btnDiv) {
            btnDiv.innerHTML = "";
            window.google.accounts.id.renderButton(btnDiv, {
              theme: "outline",
              size: "large",
              width: "100%",
              text: "signup_with",
              shape: "rectangular",
            });
          }
        } catch (e) {
          console.warn("GIS button render error:", e);
        }
      }
    };

    if (window.google?.accounts?.id) {
      initGIS();
    } else {
      const t = setTimeout(initGIS, 500);
      return () => {
        clearTimeout(t);
        window.removeEventListener("message", handleMessage);
      };
    }

    return () => window.removeEventListener("message", handleMessage);
  }, []);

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

  const handleGoogleAuth = async (googleData) => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const r = await api.post("/api/auth/google", googleData);
      localStorage.setItem("token", r.data.token);
      localStorage.setItem("user", JSON.stringify(r.data.user));
      setSuccess("Authenticated with Google! Redirecting...");
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Google Sign-Up failed.");
    } finally {
      setLoading(false);
      setShowGoogleModal(false);
    }
  };

  const handleGoogleBtnClick = () => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

    if (clientId && window.google?.accounts?.id) {
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response.credential) {
              handleGoogleAuth({ credential: response.credential });
            }
          },
        });
        window.google.accounts.id.prompt();
        return;
      } catch (err) {
        console.warn("Google GIS init error:", err);
      }
    }

    const width = 900;
    const height = 680;
    const left = Math.max(0, Math.round((window.screen.width - width) / 2));
    const top = Math.max(0, Math.round((window.screen.height - height) / 2));

    const googleAuthUrl = clientId
      ? `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(window.location.origin + '/google-callback')}&response_type=id_token&scope=openid%20email%20profile&nonce=${Date.now()}`
      : `/google-auth-popup`;

    const popup = window.open(
      googleAuthUrl,
      "GoogleAuthWindow",
      `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes,status=no,toolbar=no,menubar=no`
    );

    if (!popup || popup.closed) {
      setShowGoogleModal(true);
    } else {
      popup.focus();
    }
  };

  return (
    <div className="light-theme" style={{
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

            {/* Official Google GIS Button Container */}
            <div id="google-gis-btn" style={{ width: "100%" }}></div>

            {/* Google Sign Up Button */}
            <button
              type="button"
              onClick={handleGoogleBtnClick}
              disabled={loading}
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
                gap: "10px",
                transition: "all 0.2s ease"
              }}
            >
              <svg style={{ width: "20px", height: "20px", minWidth: "20px", minHeight: "20px" }} viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.41l3.99-3.14z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z" />
              </svg>
              <span>Sign up with Google</span>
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

      {/* Google Account Modal */}
      {showGoogleModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(15, 23, 42, 0.6)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 9999,
          padding: "16px"
        }}>
          <div style={{
            width: "100%",
            maxWidth: "420px",
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
            padding: "32px",
            boxSizing: "border-box",
            animation: "fadeIn 0.2s ease-out"
          }}>
            {/* Google Header Logo */}
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <svg style={{ width: "36px", height: "36px" }} viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.41l3.99-3.14z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z" />
              </svg>
              <h3 style={{ margin: "12px 0 4px 0", fontSize: "20px", fontWeight: "700", color: "#0F172A" }}>
                Sign up with Google
              </h3>
              <p style={{ margin: 0, fontSize: "14px", color: "#64748B" }}>
                Choose an account to continue to <b>PlacementPrep</b>
              </p>
            </div>

            {/* Account List options */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              <button
                type="button"
                onClick={() => handleGoogleAuth({ email: "student@google.com", name: "Student Google Account" })}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "12px 14px",
                  border: "1px solid #E2E8F0",
                  borderRadius: "10px",
                  backgroundColor: "#F8FAFC",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "background 0.15s ease"
                }}
              >
                <div style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "#4285F4",
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px"
                }}>
                  S
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "600", color: "#0F172A" }}>Student Account</div>
                  <div style={{ fontSize: "12px", color: "#64748B" }}>student@google.com</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleGoogleAuth({ email: "alex.prep@gmail.com", name: "Alex Prep" })}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "12px 14px",
                  border: "1px solid #E2E8F0",
                  borderRadius: "10px",
                  backgroundColor: "#F8FAFC",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "background 0.15s ease"
                }}
              >
                <div style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "#EA4335",
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px"
                }}>
                  A
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "600", color: "#0F172A" }}>Alex Prep</div>
                  <div style={{ fontSize: "12px", color: "#64748B" }}>alex.prep@gmail.com</div>
                </div>
              </button>
            </div>

            {/* Or custom account entry */}
            <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "16px", marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>
                Or enter custom Google account:
              </label>
              <input
                type="email"
                placeholder="email@gmail.com"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                style={{
                  width: "100%",
                  height: "40px",
                  padding: "0 12px",
                  marginBottom: "8px",
                  borderRadius: "6px",
                  border: "1px solid #CBD5E1",
                  fontSize: "14px",
                  boxSizing: "border-box"
                }}
              />
              <input
                type="text"
                placeholder="Full Name"
                value={googleName}
                onChange={(e) => setGoogleName(e.target.value)}
                style={{
                  width: "100%",
                  height: "40px",
                  padding: "0 12px",
                  borderRadius: "6px",
                  border: "1px solid #CBD5E1",
                  fontSize: "14px",
                  boxSizing: "border-box"
                }}
              />
            </div>

            {/* Modal Action Buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setShowGoogleModal(false)}
                style={{
                  flex: 1,
                  height: "42px",
                  backgroundColor: "#F1F5F9",
                  color: "#475569",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleGoogleAuth({ email: googleEmail, name: googleName })}
                style={{
                  flex: 1,
                  height: "42px",
                  backgroundColor: "#4285F4",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                Continue
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
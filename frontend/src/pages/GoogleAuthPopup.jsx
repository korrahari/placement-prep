import React, { useState } from "react";
import api from "../services/api";

export default function GoogleAuthPopup() {
  const [step, setStep] = useState("select_account"); // 'select_account' | 'custom_account' | 'signing_in'
  const [customEmail, setCustomEmail] = useState("");
  const [customName, setCustomName] = useState("");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [error, setError] = useState("");

  const accounts = [
    {
      name: "KORRA Hari",
      email: "korrahari110705@gmail.com",
      avatarBg: "#0F9D58",
      initial: "K",
      status: "Signed out",
    },
    {
      name: "Hari Naiik",
      email: "korrahari1204@gmail.com",
      avatarBg: "#00897B",
      initial: "H",
      status: null,
    },
    {
      name: "25265A6702 BOGI SAI KIRAN",
      email: "bsaikiran_csm25265a6702@mgit.ac.in",
      avatarBg: "#1A73E8",
      initial: "B",
      status: "Signed out",
    },
    {
      name: "Pranay Dommati",
      email: "bannydommati@gmail.com",
      avatarBg: "#E91E63",
      initial: "P",
      status: null,
    },
  ];

  const handleAccountClick = async (account) => {
    setSelectedAccount(account);
    setStep("signing_in");
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      const authData = {
        email: account.email,
        name: account.name,
      };

      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(
          {
            type: "GOOGLE_AUTH_SUCCESS",
            payload: authData,
          },
          window.location.origin
        );
        window.close();
      } else {
        const r = await api.post("/api/auth/google", authData);
        localStorage.setItem("token", r.data.token);
        localStorage.setItem("user", JSON.stringify(r.data.user));
        window.location.href = "/dashboard";
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to sign in with Google.");
      setStep("select_account");
    }
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customEmail.trim() || !customEmail.includes("@")) {
      setError("Please enter a valid Google email address.");
      return;
    }
    const displayName = customName.trim() || customEmail.split("@")[0];
    handleAccountClick({
      name: displayName,
      email: customEmail.trim(),
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#18191b",
        fontFamily: "'Google Sans', Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "32px 20px 24px 20px",
        boxSizing: "border-box",
        color: "#E3E3E3",
      }}
    >
      <div style={{ width: "100%", maxWidth: "860px", margin: "auto 0" }}>
        
        {/* Main Google OAuth Dark Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#1E1F22",
            borderRadius: "24px",
            border: "1px solid #2D2F33",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
            overflow: "hidden",
            boxSizing: "border-box",
          }}
        >
          {/* Header Bar */}
          <div
            style={{
              padding: "16px 28px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderBottom: "1px solid #2B2D31",
              fontSize: "14px",
              fontWeight: "500",
              color: "#C4C7C5",
            }}
          >
            <svg style={{ width: "18px", height: "18px", minWidth: "18px" }} viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.41l3.99-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
            <span>Sign in with Google</span>
          </div>

          {/* Card Body - 2 Column Split Layout */}
          <div
            style={{
              padding: "36px 36px 40px 36px",
              display: "flex",
              flexDirection: "row",
              gap: "48px",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
            }}
          >
            {/* Left Column: Brand & Title */}
            <div style={{ flex: "1 1 300px", minWidth: "260px" }}>
              {/* PlacementPrep App Logo */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  backgroundColor: "#2563EB",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  marginBottom: "24px",
                  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.4)",
                }}
              >
                <svg
                  style={{ width: "26px", height: "26px", fill: "none", stroke: "currentColor" }}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>

              <h1
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "36px",
                  fontWeight: "400",
                  color: "#FFFFFF",
                  letterSpacing: "-0.5px",
                  lineHeight: "1.2",
                }}
              >
                Choose an account
              </h1>
              <p
                style={{
                  margin: 0,
                  fontSize: "16px",
                  color: "#A8C7FA",
                  fontWeight: "500",
                }}
              >
                to continue to <strong style={{ color: "#A8C7FA" }}>PlacementPrep</strong>
              </p>
            </div>

            {/* Right Column: Account List or Form */}
            <div style={{ flex: "1 1 420px", minWidth: "320px" }}>
              {error && (
                <div
                  style={{
                    marginBottom: "20px",
                    padding: "12px 16px",
                    backgroundColor: "#3C1E1E",
                    border: "1px solid #8C2A2A",
                    borderRadius: "10px",
                    color: "#F2B8B8",
                    fontSize: "13px",
                  }}
                >
                  {error}
                </div>
              )}

              {/* Signing In Loading State */}
              {step === "signing_in" && (
                <div style={{ textAlign: "center", padding: "48px 0" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      margin: "0 auto 20px auto",
                      border: "3px solid #2D2F33",
                      borderTop: "3px solid #A8C7FA",
                      borderRadius: "50%",
                      animation: "spin 0.8s linear infinite",
                    }}
                  />
                  <style>{`
                    @keyframes spin {
                      0% { transform: rotate(0deg); }
                      100% { transform: rotate(360deg); }
                    }
                  `}</style>
                  <div style={{ fontSize: "17px", fontWeight: "500", color: "#FFFFFF" }}>
                    Signing in as {selectedAccount?.name}...
                  </div>
                  <div style={{ fontSize: "14px", color: "#9AA0A6", marginTop: "6px" }}>
                    {selectedAccount?.email}
                  </div>
                </div>
              )}

              {/* Account Selector View */}
              {step === "select_account" && (
                <div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    {accounts.map((acc, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAccountClick(acc)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "14px 10px",
                          border: "none",
                          borderBottom: idx === accounts.length - 1 ? "none" : "1px solid #2A2C30",
                          backgroundColor: "transparent",
                          cursor: "pointer",
                          textAlign: "left",
                          borderRadius: "8px",
                          transition: "background 0.15s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#27292D")}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                          <div
                            style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              backgroundColor: acc.avatarBg,
                              color: "#FFFFFF",
                              fontWeight: "600",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "17px",
                              flexShrink: 0,
                            }}
                          >
                            {acc.initial}
                          </div>
                          <div>
                            <div style={{ fontSize: "15px", fontWeight: "600", color: "#E3E3E3" }}>
                              {acc.name}
                            </div>
                            <div style={{ fontSize: "13px", color: "#9AA0A6", marginTop: "2px" }}>
                              {acc.email}
                            </div>
                          </div>
                        </div>

                        {acc.status && (
                          <div style={{ fontSize: "12px", color: "#9AA0A6", fontWeight: "400" }}>
                            {acc.status}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Use another account button */}
                  <button
                    type="button"
                    onClick={() => setStep("custom_account")}
                    style={{
                      width: "100%",
                      height: "48px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "0 18px",
                      border: "none",
                      backgroundColor: "#2B2D31",
                      borderRadius: "24px",
                      color: "#E3E3E3",
                      cursor: "pointer",
                      fontSize: "14px",
                      fontWeight: "500",
                      marginTop: "16px",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#35383D")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2B2D31")}
                  >
                    <svg
                      style={{ width: "20px", height: "20px", color: "#C4C7C5" }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <span>Use another account</span>
                  </button>

                  {/* Privacy & Terms Notice */}
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9AA0A6",
                      lineHeight: "1.6",
                      marginTop: "32px",
                      marginBottom: 0,
                    }}
                  >
                    Before using this app, you can review PlacementPrep's{" "}
                    <strong style={{ color: "#8AB4F8", fontWeight: "600" }}>Privacy Policy</strong>{" "}
                    and <strong style={{ color: "#8AB4F8", fontWeight: "600" }}>Terms of Service</strong>.
                  </p>
                </div>
              )}

              {/* Custom Account Form */}
              {step === "custom_account" && (
                <form onSubmit={handleCustomSubmit} style={{ marginTop: "8px" }}>
                  <div style={{ marginBottom: "20px" }}>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#C4C7C5",
                        marginBottom: "8px",
                      }}
                    >
                      Google Email Address:
                    </label>
                    <input
                      type="email"
                      placeholder="your.email@gmail.com"
                      value={customEmail}
                      onChange={(e) => setCustomEmail(e.target.value)}
                      style={{
                        width: "100%",
                        height: "46px",
                        padding: "0 16px",
                        borderRadius: "8px",
                        backgroundColor: "#161719",
                        border: "1px solid #3C4043",
                        fontSize: "15px",
                        color: "#FFFFFF",
                        boxSizing: "border-box",
                        outline: "none",
                      }}
                      autoFocus
                      required
                    />
                  </div>

                  <div style={{ marginBottom: "28px" }}>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#C4C7C5",
                        marginBottom: "8px",
                      }}
                    >
                      Full Name (Optional):
                    </label>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      style={{
                        width: "100%",
                        height: "46px",
                        padding: "0 16px",
                        borderRadius: "8px",
                        backgroundColor: "#161719",
                        border: "1px solid #3C4043",
                        fontSize: "15px",
                        color: "#FFFFFF",
                        boxSizing: "border-box",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <button
                      type="button"
                      onClick={() => setStep("select_account")}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#8AB4F8",
                        fontSize: "14px",
                        fontWeight: "500",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      Back to accounts
                    </button>

                    <button
                      type="submit"
                      style={{
                        height: "40px",
                        padding: "0 28px",
                        backgroundColor: "#A8C7FA",
                        color: "#040E25",
                        border: "none",
                        borderRadius: "20px",
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      Next
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Outer Bottom Footer */}
      <div
        style={{
          width: "100%",
          maxWidth: "860px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "12px",
          color: "#9AA0A6",
          paddingTop: "16px",
        }}
      >
        <div>English (United Kingdom) ▼</div>
        <div style={{ display: "flex", gap: "24px" }}>
          <span style={{ cursor: "pointer" }}>Help</span>
          <span style={{ cursor: "pointer" }}>Privacy</span>
          <span style={{ cursor: "pointer" }}>Terms</span>
        </div>
      </div>
    </div>
  );
}

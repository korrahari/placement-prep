import React, { useEffect } from "react";
import api from "../services/api";

export default function GoogleCallback() {
  useEffect(() => {
    const processGoogleCallback = async () => {
      // Parse hash or query parameters returned from Google OAuth
      const hash = window.location.hash;
      const query = new URLSearchParams(window.location.search);

      let accessToken = null;
      let idToken = null;

      if (hash) {
        const hashParams = new URLSearchParams(hash.substring(1));
        accessToken = hashParams.get("access_token");
        idToken = hashParams.get("id_token");
      }

      if (!accessToken && !idToken) {
        accessToken = query.get("access_token");
        idToken = query.get("id_token");
      }

      try {
        let authPayload = {};

        if (accessToken) {
          // Fetch user details from Google UserInfo API using the access token
          const userInfoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          if (userInfoRes.ok) {
            const googleUser = await userInfoRes.json();
            authPayload = {
              email: googleUser.email,
              name: googleUser.name || googleUser.given_name,
            };
          }
        } else if (idToken) {
          authPayload = { credential: idToken };
        }

        if (authPayload.email || authPayload.credential) {
          if (window.opener && !window.opener.closed) {
            window.opener.postMessage(
              {
                type: "GOOGLE_AUTH_SUCCESS",
                payload: authPayload,
              },
              window.location.origin
            );
            window.close();
            return;
          } else {
            // Direct navigation fallback
            const r = await api.post("/api/auth/google", authPayload);
            localStorage.setItem("token", r.data.token);
            localStorage.setItem("user", JSON.stringify(r.data.user));
            window.location.href = "/dashboard";
            return;
          }
        }
      } catch (err) {
        console.error("Google Callback Error:", err);
      }

      // If parsing failed or fallback needed
      if (window.opener && !window.opener.closed) {
        window.close();
      } else {
        window.location.href = "/";
      }
    };

    processGoogleCallback();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        backgroundColor: "#FFFFFF",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          border: "4px solid #E2E8F0",
          borderTop: "4px solid #4285F4",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
          marginBottom: "16px",
        }}
      />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div style={{ fontSize: "16px", fontWeight: "600", color: "#0F172A" }}>
        Connecting to Google Accounts...
      </div>
      <div style={{ fontSize: "14px", color: "#64748B", marginTop: "4px" }}>
        Please wait while we complete authentication.
      </div>
    </div>
  );
}

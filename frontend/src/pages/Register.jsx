import React, { useState } from "react";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:4000";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    try {
      const r = await axios.post("/api/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("token", r.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(r.data.user)
      );

      alert("Registration Successful!");

      // Go to Login Page
      window.location.href = "/";
    } catch (e) {
      alert(
        e.response?.data?.message ||
          e.message
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl mb-4">
        Register
      </h1>

      <form
        onSubmit={submit}
        className="space-y-3"
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="w-full p-2 rounded bg-slate-700"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-2 rounded bg-slate-700"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-2 rounded bg-slate-700"
        />

        <button className="px-4 py-2 bg-indigo-600 rounded">
          Register
        </button>
      </form>

      <br />

      <p>
        Already have an account?{" "}
        <a
          href="/"
          style={{
            color: "cyan",
          }}
        >
          Login
        </a>
      </p>
    </div>
  );
}
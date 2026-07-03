import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import Copilot from "./pages/Copilot";

import ResumeBuilder from "./pages/ResumeBuilder";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ATS from "./pages/ATS";

import CodingPractice from "./pages/CodingPractice";
import ProblemDetail from "./pages/ProblemDetail";

import Quiz from "./pages/Quiz";
import MockInterview from "./pages/MockInterview";

import Leaderboard from "./pages/Leaderboard";
import Contest from "./pages/Contest";
import ContestHistory from "./pages/ContestHistory";

import Jobs from "./pages/Jobs";

import Profile from "./pages/Profile";
import SubmissionHistory from "./pages/SubmissionHistory";
import GitHubAnalyzer from "./pages/GitHubAnalyzer";
import LinkedInOptimizer from "./pages/LinkedInOptimizer";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Dashboard */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Resume */}

        <Route
          path="/resume-builder"
          element={<ResumeBuilder />}
        />

        <Route
          path="/resume-analyzer"
          element={<ResumeAnalyzer />}
        />

        <Route
          path="/ats"
          element={<ATS />}
        />

        {/* AI */}

        <Route
          path="/copilot"
          element={<Copilot />}
        />

        <Route
          path="/mock"
          element={<MockInterview />}
        />

        {/* Coding */}

        <Route
          path="/coding"
          element={<CodingPractice />}
        />

        <Route
          path="/coding/:id"
          element={<ProblemDetail />}
        />

        {/* Quiz */}

        <Route
          path="/quiz"
          element={<Quiz />}
        />

        {/* Jobs */}

        <Route
          path="/jobs"
          element={<Jobs />}
        />

        {/* Contest */}

        <Route
          path="/leaderboard"
          element={<Leaderboard />}
        />

        <Route
          path="/contest"
          element={<Contest />}
        />
        <Route
  path="/linkedin"
  element={<LinkedInOptimizer />}
/>

        <Route
          path="/contest-history"
          element={<ContestHistory />}
        />

        {/* GitHub */}

        <Route
          path="/github"
          element={<GitHubAnalyzer />}
        />

        {/* Profile */}

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/history"
          element={<SubmissionHistory />}
        />

      </Routes>
    </BrowserRouter>
  );
}
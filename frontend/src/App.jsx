import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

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
        {/* Public Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Authenticated Platform Pages wrapped with Layout Sidebar */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
          <Route path="/ats" element={<ATS />} />
          <Route path="/copilot" element={<Copilot />} />
          <Route path="/mock" element={<MockInterview />} />
          <Route path="/coding" element={<CodingPractice />} />
          <Route path="/coding/:id" element={<ProblemDetail />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/contest" element={<Contest />} />
          <Route path="/contest-history" element={<ContestHistory />} />
          <Route path="/linkedin" element={<LinkedInOptimizer />} />
          <Route path="/github" element={<GitHubAnalyzer />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/history" element={<SubmissionHistory />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
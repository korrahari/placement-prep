import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import Copilot from "./pages/Copilot";

import ResumeBuilder from "./pages/ResumeBuilder";
import ATS from "./pages/ATS";

import CodingPractice from "./pages/CodingPractice";
import ProblemDetail from "./pages/ProblemDetail";

import Quiz from "./pages/Quiz";
import MockInterview from "./pages/MockInterview";

import Leaderboard from "./pages/Leaderboard";
import Contest from "./pages/Contest";
import ContestHistory from "./pages/ContestHistory";

import Profile from "./pages/Profile";
import GitHubAnalyzer from "./pages/GitHubAnalyzer";
import LinkedInOptimizer from "./pages/LinkedInOptimizer";
import DocumentAI from "./pages/DocumentAI";
import GoogleAuthPopup from "./pages/GoogleAuthPopup";
import GoogleCallback from "./pages/GoogleCallback";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/google-auth-popup" element={<GoogleAuthPopup />} />
        <Route path="/google-callback" element={<GoogleCallback />} />

        {/* Authenticated Platform Pages wrapped with Layout Sidebar */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/ats" element={<ATS />} />
          <Route path="/copilot" element={<Copilot />} />
          <Route path="/mock" element={<MockInterview />} />
          <Route path="/coding" element={<CodingPractice />} />
          <Route path="/coding/:id" element={<ProblemDetail />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/contest" element={<Contest />} />
          <Route path="/contest-history" element={<ContestHistory />} />
          <Route path="/linkedin" element={<LinkedInOptimizer />} />
          <Route path="/github" element={<GitHubAnalyzer />} />
          <Route path="/document-ai" element={<DocumentAI />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
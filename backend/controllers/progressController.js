const UserProgress = require("../models/UserProgress");
const User = require("../models/User");
const mongoose = require("mongoose");

exports.saveQuizScore = async (req, res) => {
  try {
    const { user, score, strengths, improvements, recommendations } = req.body;
    let progress = await UserProgress.findOne({ user });

    if (!progress) {
      progress = await UserProgress.create({
        user,
        weeklyQuizScore: score,
        strengths,
        improvements,
        recommendations,
        overallProgress: score
      });
    } else {
      progress.weeklyQuizScore = score;
      progress.strengths = strengths;
      progress.improvements = improvements;
      progress.recommendations = recommendations;
      progress.overallProgress = Math.round(
        ((progress.weeklyQuizScore || 0) + (progress.mockInterviewScore || 0) + (progress.codingScore || 0) + (progress.resumeScore || 0)) / 4
      );
      await progress.save();
    }

    res.json({ message: "Quiz Score Saved", progress });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

exports.saveInterviewScore = async (req, res) => {
  try {
    const { user, score, strengths, improvements, recommendations } = req.body;
    let progress = await UserProgress.findOne({ user });

    if (!progress) {
      progress = await UserProgress.create({
        user,
        mockInterviewScore: score,
        strengths,
        improvements,
        recommendations,
        overallProgress: score
      });
    } else {
      progress.mockInterviewScore = score;
      progress.strengths = strengths;
      progress.improvements = improvements;
      progress.recommendations = recommendations;
      progress.overallProgress = Math.round(
        ((progress.weeklyQuizScore || 0) + (progress.mockInterviewScore || 0) + (progress.codingScore || 0) + (progress.resumeScore || 0)) / 4
      );
      await progress.save();
    }

    res.json({ message: "Interview Score Saved", progress });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let leaderboard = [];

    if (isDbConnected) {
      const users = await User.find({}, "name email role").lean();
      const progressDocs = await UserProgress.find().lean();
      const progressMap = new Map();
      progressDocs.forEach((p) => {
        if (p.user) progressMap.set(p.user.toString(), p);
      });

      leaderboard = users.map((u) => {
        const p = progressMap.get(u._id.toString()) || {};
        const score = p.overallProgress || (p.codingScore || 0) + (p.weeklyQuizScore || 0);
        return {
          id: u._id,
          name: u.name || "Aspirant",
          email: u.email,
          role: u.role || "Placement Aspirant",
          score: score,
          solved: Math.floor((p.codingScore || 0) / 10),
          avatar: (u.name || "A").charAt(0).toUpperCase()
        };
      });

      leaderboard.sort((a, b) => b.score - a.score);
    }

    res.json(leaderboard);
  } catch (err) {
    console.error("Leaderboard Error:", err);
    res.status(500).json({ message: err.message });
  }
};
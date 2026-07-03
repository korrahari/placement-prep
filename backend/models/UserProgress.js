const mongoose = require("mongoose");

const userProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    weeklyQuizScore: {
      type: Number,
      default: 0
    },

    mockInterviewScore: {
      type: Number,
      default: 0
    },

    codingScore: {
      type: Number,
      default: 0
    },

    resumeScore: {
      type: Number,
      default: 0
    },

    overallProgress: {
      type: Number,
      default: 0
    },

    strengths: {
      type: [String],
      default: []
    },

    improvements: {
      type: [String],
      default: []
    },

    recommendations: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "UserProgress",
  userProgressSchema
);
const express = require("express");

const router = express.Router();

const {
  saveResume,
  getResume,
  buildFromProfile,
  improveResume,
} = require("../controllers/resumeBuilderController");

// Save Resume
router.post("/save", saveResume);

// Get All Resumes
router.get("/", getResume);

// Build Resume
router.post("/build", buildFromProfile);

// Improve Resume using AI
router.post("/improve", improveResume);

module.exports = router;
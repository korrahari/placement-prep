const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const atsController = require("../controllers/atsController");

// Upload PDF/DOCX Resume
router.post(
  "/check",
  upload.single("resume"),
  atsController.checkATS
);

// Analyze pasted resume text
router.post(
  "/text",
  atsController.checkATS
);

module.exports = router;
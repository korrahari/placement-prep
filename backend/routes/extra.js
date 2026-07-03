const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const copilot = require("../controllers/copilotController");
const resumeBuilder = require("../controllers/resumeBuilderController");
const jd = require("../controllers/jdController");
const github = require("../controllers/githubController");
const linkedin = require("../controllers/linkedinController");
const notifications = require("../controllers/notificationController");
const analytics = require("../controllers/analyticsController");
const judge0 = require("../controllers/judge0Controller");

console.log({
  summary: typeof copilot.summary,
  recommendJobs: typeof copilot.recommendJobs,
  buildFromProfile: typeof resumeBuilder.buildFromProfile,
  matchJD: typeof jd.matchJD,
  analyze: typeof github.analyze,
  optimizeLinkedIn: typeof linkedin.optimizeLinkedIn,
  list: typeof notifications.list,
  create: typeof notifications.create,
  progress: typeof analytics.progress,
  submit: typeof judge0.submit,
});

router.get("/copilot/summary", auth, copilot.summary);
router.get("/copilot/jobs", auth, copilot.recommendJobs);

// router.post("/resume/build", auth, resumeBuilder.buildFromProfile);

router.post("/jd/match", auth, jd.matchJD);
router.post("/github/analyze", auth, github.analyze);

// LinkedIn
router.post("/linkedin/optimize", auth, linkedin.optimizeLinkedIn);

// Notifications
router.get("/notifications", auth, notifications.list);
router.post("/notifications", auth, notifications.create);

// Analytics
router.get("/analytics/progress", auth, analytics.progress);

// Judge0
router.post("/judge0/submit", auth, judge0.submit);

module.exports = router;
const express = require("express");
const router = express.Router();

const {
  saveQuizScore,
  saveInterviewScore,
  getLeaderboard
} = require("../controllers/progressController");

router.get("/quiz", (req, res) => {
  res.json({ message: "Progress API Working" });
});

router.get("/leaderboard", getLeaderboard);

router.post("/quiz", saveQuizScore);
router.post("/interview", saveInterviewScore);

module.exports = router;
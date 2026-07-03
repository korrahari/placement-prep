const express = require("express");
const router = express.Router();

const {
  getWeeklyQuiz
} = require("../controllers/quizController");

router.get("/weekly", getWeeklyQuiz);

module.exports = router;
const express = require("express");
const router = express.Router();

const {
  optimizeLinkedIn,
} = require("../controllers/linkedinController");

router.post(
  "/optimize",
  optimizeLinkedIn
);

module.exports = router;
const express = require("express");
const router = express.Router();

const { matchJD } = require("../controllers/jdController");

router.post("/match", matchJD);

module.exports = router;
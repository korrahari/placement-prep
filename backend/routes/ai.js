const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { atsScore, mockInterview } = require('../controllers/aiController');

router.post('/ats', auth, atsScore);
router.post('/mock', auth, mockInterview);

module.exports = router;

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const { analyzeResume, atsScore, mockInterview } = require('../controllers/aiController');

router.post('/resume', auth, upload.single('resume'), analyzeResume);
router.post('/ats', auth, atsScore);
router.post('/mock', auth, mockInterview);

module.exports = router;

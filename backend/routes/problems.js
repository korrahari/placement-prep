const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { listProblems, createProblem } = require('../controllers/problemController');

router.get('/', auth, listProblems);
router.post('/', auth, role('admin'), createProblem);

module.exports = router;

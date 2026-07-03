const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { listUsers } = require('../controllers/adminController');

router.get('/users', auth, role('admin'), listUsers);

module.exports = router;

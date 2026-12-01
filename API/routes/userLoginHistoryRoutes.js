const express = require('express');
const router = express.Router();
const { userLoginHistory } = require('../controllers/userLoginHistoryController');

// Route: GET /api/user/login-history?user_id=123
router.get('/login-history', userLoginHistory);

module.exports = router;

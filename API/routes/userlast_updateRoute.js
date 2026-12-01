
const express = require('express');
const router = express.Router();
const {  getLastTime } = require('../controllers/userlastupdateControllers');

// Route: GET /api/user/login-history?user_id=123
router.get('/last-update', getLastTime);

module.exports = router;

const express = require('express');
const router = express.Router();
const { getPlanJobUsage } = require('../controllers/recruiterDashboardController');
const verifyToken = require('../middleware/verifyToken');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');

router.get('/plan-job-usage', verifyToken, authRecruiter, getPlanJobUsage);

module.exports = router;

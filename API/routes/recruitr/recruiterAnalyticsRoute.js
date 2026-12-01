const express = require('express');
const router = express.Router();

const { recruiterAnalytics} = require('../../controllers/recruitr/recruiterAnalyticsController');

router.get('/recruiter-analytics', recruiterAnalytics);

module.exports = router;
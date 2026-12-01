const express = require('express');
const router = express.Router();

const {
  recruiterDashboard
} = require('../../controllers/recruitr/dashbordController');

router.get('/recruiter-dashboard', recruiterDashboard);

module.exports = router;
const express = require('express');
const router = express.Router();
const { viewResume } = require('../../controllers/resume-views/resume_viewController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');

router.get('/view-resume', authRecruiter, viewResume);

module.exports = router;
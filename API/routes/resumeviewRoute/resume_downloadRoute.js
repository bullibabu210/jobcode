const express = require('express');
const router = express.Router();
const { downloadResume } = require('../../controllers/resume-views/resume_downloadControllers');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.get('/resume-downloads', authRecruiter, downloadResume);

module.exports = router;
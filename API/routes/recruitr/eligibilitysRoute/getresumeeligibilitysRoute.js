const express = require('express');
const router = express.Router();
const { checkJobPostEligibility } = require('../../../controllers/eligibilitys/job-post-eligibilityControllers');


router.get('/check-resume-eligibility-plan', checkJobPostEligibility);

module.exports = router;

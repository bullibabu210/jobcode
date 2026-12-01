const express = require('express');
const router = express.Router();
const { UpdateJob } = require('../../controllers/recruitr/updateJobController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.put('/update-job-details', authRecruiter, UpdateJob);

module.exports = router;
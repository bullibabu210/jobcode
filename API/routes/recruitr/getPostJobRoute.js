const express = require('express');
const router = express.Router();
const { getPostJobDetails } = require('../../controllers/recruitr/getPostJobController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.get('/get-job-details', authRecruiter,  getPostJobDetails);

module.exports = router;


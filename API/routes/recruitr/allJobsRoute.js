const express = require('express');
const router = express.Router();
const { jobDetailsGet } = require('../../controllers/recruitr/getJobsControllers');


router.get('/all-jobs',  jobDetailsGet);

module.exports = router;


const express = require('express');
const router = express.Router();
const { getJobDetailsID } = require('../../controllers/recruitr/getJob_by_job_idController');


router.get('/get-job-id',  getJobDetailsID);

module.exports = router;


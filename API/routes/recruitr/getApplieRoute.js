
const express = require('express');
const router = express.Router();
const { getAppliedJobs } = require('../../controllers/recruitr/getAppliedJobsController');


router.get('/get-applied-job',  getAppliedJobs);

module.exports = router;


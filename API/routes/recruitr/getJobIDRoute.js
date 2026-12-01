const express = require('express');
const router = express.Router();
const { jobDetailsbyID } = require('../../controllers/recruitr/jobbyIdController');


router.get('/get-job-by-id',  jobDetailsbyID);

module.exports = router;


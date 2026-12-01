const express = require('express');
const router = express.Router();
const { searchJobs } = require('../../controllers/recruitr/alljobsController');


router.get('/get-all-company-jobs',  searchJobs);

module.exports = router;


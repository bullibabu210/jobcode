const express = require('express');
const router = express.Router();
const { getProjectDetails } = require('../../controllers/projects/getprojectController');


router.get('/get-project-details', getProjectDetails);

module.exports = router;
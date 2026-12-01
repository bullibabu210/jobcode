const express = require('express');
const router = express.Router();
const { projectDetails } = require('../../controllers/projects/projectsController');


router.post('/project-details', projectDetails);

module.exports = router;
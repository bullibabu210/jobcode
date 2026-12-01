

const express = require('express');
const router = express.Router();
const { update_projectDetails } = require('../../controllers/projects/updateController');


router.put('/update-project-details', update_projectDetails);

module.exports = router;
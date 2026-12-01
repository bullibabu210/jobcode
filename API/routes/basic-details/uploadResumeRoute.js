const express = require('express');
const router = express.Router();
const { updateResume } = require('../../controllers/basic-details/resumeuploadController');


router.put('/update-resume', updateResume);

module.exports = router;

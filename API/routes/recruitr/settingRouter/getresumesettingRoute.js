const express = require('express');
const router = express.Router();
const { getResumeSettingThreshold } = require('../../../controllers/recruitr/settings/getresumesettingsController');


router.get('/get-resume-threshold', getResumeSettingThreshold);

module.exports = router;




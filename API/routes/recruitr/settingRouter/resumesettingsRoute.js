const express = require('express');
const router = express.Router();
const { resumeSetting_threshold } = require('../../../controllers/recruitr/settings/resumesettingsController');


router.post('/resume-threshold', resumeSetting_threshold);

module.exports = router;




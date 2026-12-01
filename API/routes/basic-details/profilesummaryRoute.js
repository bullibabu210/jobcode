const express = require('express');
const router = express.Router();
const { updateProfileSummary } = require('../../controllers/basic-details/profilesummaryController');


router.put('/profile-summary', updateProfileSummary);

module.exports = router;

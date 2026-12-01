const express = require('express');
const router = express.Router();
const { languageDetails } = require('../../controllers/languages/languagesControllers');


router.post('/lang-details', languageDetails);

module.exports = router;
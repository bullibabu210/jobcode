

const express = require('express');
const router = express.Router();
const { languageDetailsUpdate } = require('../../controllers/languages/updatelanguageControllers');


router.put('/update-language-details', languageDetailsUpdate);

module.exports = router;
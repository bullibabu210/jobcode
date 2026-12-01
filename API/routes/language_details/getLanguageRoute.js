const express = require('express');
const router = express.Router();
const { getlangDetails } = require('../../controllers/languages/getlanguageControllers');


router.get('/get-lang-details', getlangDetails);

module.exports = router;
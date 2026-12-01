const express = require('express');
const router = express.Router();
const { deleteLangDetails } = require('../../controllers/languages/deleteControllers');


router.delete('/delete-lang-details', deleteLangDetails);

module.exports = router;
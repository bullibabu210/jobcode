const express = require('express');
const router = express.Router();
const { parseJDDocument } = require('../../controllers/search-candidates/aijdfileuploadController');

router.post('/parse-jd-document', parseJDDocument);

module.exports = router;
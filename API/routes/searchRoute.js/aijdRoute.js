const express = require('express');
const router = express.Router();
const { parseJD } = require('../../controllers/search-candidates/aiJDController');

router.post('/parse-jd', parseJD);

module.exports = router;
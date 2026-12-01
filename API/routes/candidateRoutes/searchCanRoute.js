const express = require('express');
const router = express.Router();
const { SearchCandidate } = require('../../controllers/search-candidates/searchCandidatesController');


router.get('/search-candidates', SearchCandidate);

module.exports = router;
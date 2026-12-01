const express = require('express');
const router = express.Router();
const { SearchCandidate } = require('../../controllers/search-candidates/searchCandidatesController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.get('/candidate-list', authRecruiter, SearchCandidate);

module.exports = router;
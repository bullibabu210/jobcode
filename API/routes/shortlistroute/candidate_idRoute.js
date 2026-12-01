const express = require('express');
const router = express.Router();
const { getShortlistedCandidates } = require('../../controllers/shortlist/candidate_idController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');


router.get('/shortlist-candidate-id', authRecruiter, getShortlistedCandidates);

module.exports = router;
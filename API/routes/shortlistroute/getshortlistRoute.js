const express = require('express');
const router = express.Router();
const { getShortlistedCandidates } = require('../../controllers/shortlist/getshortlistController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');

router.get('/shortlist', authRecruiter, getShortlistedCandidates);

module.exports = router;

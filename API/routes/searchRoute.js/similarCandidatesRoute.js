const express = require('express');
const router = express.Router();
const {getSimilarCandidates } = require('../../controllers/search-candidates/similar_candidates');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.get("/similar-candidates/:candidateId", authRecruiter, getSimilarCandidates
);

module.exports = router;
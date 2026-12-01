const express = require('express');
const router = express.Router();
const { shortlistCandidate } = require('../../controllers/shortlist/shortlistController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.post('/shortlist-candidate', authRecruiter, shortlistCandidate);

module.exports = router;


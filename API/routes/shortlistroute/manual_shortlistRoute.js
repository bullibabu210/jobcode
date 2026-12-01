const express = require('express');
const router = express.Router();
const { manual_update_Candidate_Status } = require('../../controllers/shortlist/manual_shorlistController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.put('/manual-shortlist-status', authRecruiter, manual_update_Candidate_Status);

module.exports = router;
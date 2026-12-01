const express = require('express');
const router = express.Router();
const { updateCandidateStatus } = require('../../controllers/shortlist/shortlistStatusController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.put('/update-aishorlist-status', authRecruiter, updateCandidateStatus);

module.exports = router;
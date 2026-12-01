
const express = require('express');
const router = express.Router();

const { verifyCandidate } = require('../controllers/verifyCandidateController');
const authRecruiter = require('../controllers/middleware/authRecruiter');


router.put('/verify-candidate', authRecruiter, verifyCandidate);

module.exports = router;

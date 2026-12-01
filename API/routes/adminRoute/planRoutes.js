const express = require('express');
const router = express.Router();

const authRecruiter = require('../../controllers/middleware/authRecruiter');
const { checkRecruiterSeat } = require('../../controllers/admin/checkRecruiterSeatControllers');

router.get('/check-recruiter-seat', authRecruiter, checkRecruiterSeat);

module.exports = router;
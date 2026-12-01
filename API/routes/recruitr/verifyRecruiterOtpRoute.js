const express = require('express');
const router = express.Router();

const {verifyRecruiterOtp} = require('../../controllers/recruitr/verifyRecruiterOtp');

router.post('/verify-otp', verifyRecruiterOtp);

module.exports = router;
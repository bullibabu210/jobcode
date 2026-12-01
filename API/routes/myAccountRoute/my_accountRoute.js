const express = require('express');
const router = express.Router();

const { getMyAccount } = require('../../controllers/my-account/myaccountController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');

// 🔐 Get My Account Details
router.get('/my-account', authRecruiter, getMyAccount);

module.exports = router;

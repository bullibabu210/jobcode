const express = require('express');
const router = express.Router();

const { getWallet } = require('../../controllers/wallet-balance/getwalletController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');

// GET wallet balance
router.get('/get-wallet', authRecruiter, getWallet);

module.exports = router;

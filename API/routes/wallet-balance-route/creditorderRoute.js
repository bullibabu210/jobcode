
const express = require('express');
const router = express.Router();

const { createCreditOrder } = require('../../controllers/wallet-balance/creditorderController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');

// GET wallet balance
router.post('/create-credit-order', authRecruiter, createCreditOrder);

module.exports = router;

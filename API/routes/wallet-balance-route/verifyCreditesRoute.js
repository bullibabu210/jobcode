const express = require('express');
const router = express.Router();
const { verifyCreditPayment } = require('../../controllers/wallet-balance/verifyCreditPaymentController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');


router.post('/payments-verify-credits', authRecruiter,verifyCreditPayment);

module.exports = router;



const express = require('express');
const router = express.Router();
const { paymentsDetails } = require('../../controllers/payments/paymentControllers');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');

router.post('/payments-submit', authRecruiter, paymentsDetails);

module.exports = router;
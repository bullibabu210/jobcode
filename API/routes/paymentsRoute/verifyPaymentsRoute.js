const express = require('express');
const router = express.Router();
const { verifyPayment } = require('../../controllers/payments/verifyPaymentControllers');


router.post('/payments-verify', verifyPayment);

module.exports = router;
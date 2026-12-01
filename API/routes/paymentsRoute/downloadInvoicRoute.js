const express = require('express');
const router = express.Router();
const { downloadInvoice } = require('../../controllers/payments/downloadInvoiceControllers');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.get( '/download-invoice/:id', authRecruiter, downloadInvoice);

module.exports = router;
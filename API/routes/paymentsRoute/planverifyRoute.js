const express = require('express');
const router = express.Router();
const { verifyRecruiterPlan } = require('../../controllers/payments/verify-planControllers');


router.post('/plan-verify', verifyRecruiterPlan);

module.exports = router;
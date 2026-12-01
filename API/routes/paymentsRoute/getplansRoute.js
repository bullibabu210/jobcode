const express = require('express');
const router = express.Router();
const { getActivePlan } = require('../../controllers/payments/getplansControllers');
const authRecruiter = require('../../controllers/middleware/authRecruiter');


router.get('/get-active-plans', authRecruiter, getActivePlan);

module.exports = router;
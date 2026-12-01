const express = require('express');
const router = express.Router();
const { getPricingPlans } = require('../../controllers/admin/getpricing_plansController');

router.get('/get-pricing-plans', getPricingPlans);

module.exports = router;
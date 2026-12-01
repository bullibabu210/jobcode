const express = require('express');
const router = express.Router();
const { plansPrice } = require('../../controllers/admin/plansController');


router.post('/pricing-plans', plansPrice);

module.exports = router;
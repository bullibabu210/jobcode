const express = require('express');
const router = express.Router();
const { getPricingPlanById } = require('../../controllers/admin/getplan_by_idController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');
router.get('/get-plans', authRecruiter, getPricingPlanById);

module.exports = router;
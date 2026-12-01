

const express = require('express');
const router = express.Router();
const { GetActivePlanId } = require('../../controllers/admin/activePlanIDControllers');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.get('/get-active-plan-id', authRecruiter, GetActivePlanId);
module.exports = router;
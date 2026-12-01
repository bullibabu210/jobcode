
const express = require('express');
const router = express.Router();

const { createRecruiter } = require('../../controllers/team-managment/createRecruiterController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');
const planRequired = require('../../controllers/middleware/planRequired');

// GET wallet balance
router.post('/create-recruiter', authRecruiter, planRequired, createRecruiter);

module.exports = router;

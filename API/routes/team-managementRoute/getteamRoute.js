
const express = require('express');
const router = express.Router();

const {getTeamMembers } = require('../../controllers/team-managment/getteammumbersController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');

// GET wallet balance
router.get('/get-team-members', authRecruiter,  getTeamMembers);

module.exports = router;

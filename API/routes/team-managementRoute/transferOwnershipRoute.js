
const express = require('express');
const router = express.Router();

const {transferOwnership } = require('../../controllers/team-managment/transferOwnershipController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');

// GET wallet balance
router.put( '/transfer-ownership', authRecruiter, transferOwnership);

module.exports = router;
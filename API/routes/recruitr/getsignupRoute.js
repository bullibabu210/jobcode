const express = require('express');
const router = express.Router();
const { getSignupDetails } = require('../../controllers/recruitr/getsignupController');


router.post('/get-recruit-signup',  getSignupDetails);

module.exports = router;


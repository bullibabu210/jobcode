const express = require('express');
const router = express.Router();
const { recruitSignup } = require('../../controllers/recruitr/signupControllers');


router.post('/recuritr-signup', recruitSignup);

module.exports = router;

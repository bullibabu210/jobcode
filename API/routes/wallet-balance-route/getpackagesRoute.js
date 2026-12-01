const express = require('express');
const router = express.Router();

const { getCreditPackages } = require('../../controllers/wallet-balance/getcreditpackageController');


// GET credit packages
router.get('/credit-packages', getCreditPackages);

module.exports = router;



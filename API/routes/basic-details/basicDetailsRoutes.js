const express = require('express');
const router = express.Router();
const { basicDetails } = require('../../controllers/basic-details/basicDetailsController');


router.post('/basic-details', basicDetails);

module.exports = router;

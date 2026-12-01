const express = require('express');
const router = express.Router();
const { getbasicDetails } = require('../../controllers/basic-details/getbasicDetailsController');


router.get('/get-basic-details', getbasicDetails);

module.exports = router;
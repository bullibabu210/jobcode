const express = require('express');
const router = express.Router();
const { updateBasicDetails } = require('../../controllers/basic-details/updateDetailsController');


router.put('/update-basic-details', updateBasicDetails);

module.exports = router;

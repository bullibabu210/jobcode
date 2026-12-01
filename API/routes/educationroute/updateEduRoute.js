

const express = require('express');
const router = express.Router();
const { educationDetailsUpdated } = require('../../controllers/education/updateController');


router.put('/update-education-details', educationDetailsUpdated);

module.exports = router;
const express = require('express');
const router = express.Router();
const { educationDetails } = require('../../controllers/education/educationController');


router.post('/education-details', educationDetails);

module.exports = router;
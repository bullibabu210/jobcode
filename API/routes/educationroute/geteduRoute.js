const express = require('express');
const router = express.Router();
const { geteduDetails } = require('../../controllers/education/geteducationController');


router.get('/get-edu-details', geteduDetails);

module.exports = router;
const express = require('express');
const router = express.Router();
const { certificationDetails } = require('../../controllers/certification/certificationController');


router.post('/certification-details', certificationDetails);

module.exports = router;
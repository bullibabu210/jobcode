const express = require('express');
const router = express.Router();
const { getcertificationDetails } = require('../../controllers/certification/getcertificationController');


router.get('/get-certification-details', getcertificationDetails);

module.exports = router;
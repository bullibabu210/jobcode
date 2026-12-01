const express = require('express');
const router = express.Router();
const { getCompanyDetailsById } = require('../../controllers/recruitr/getcompanybyIDController');

router.get('/get-company-details-by-id', getCompanyDetailsById);

module.exports = router;


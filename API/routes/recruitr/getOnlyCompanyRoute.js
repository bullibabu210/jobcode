const express = require('express');
const router = express.Router();
const { GetCompaniesName } = require('../../controllers/recruitr/getOnlyCompanyController');


router.get('/get-company-name',  GetCompaniesName);

module.exports = router;


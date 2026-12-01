const express = require('express');
const router = express.Router();
const { getAddedCompany } = require('../../controllers/recruitr/getallCompaniesController');

router.get('/get-all-companies',  getAddedCompany);

module.exports = router;


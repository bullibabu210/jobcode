const express = require('express');
const router = express.Router();
const { getAddedCompany } = require('../../controllers/recruitr/getCompanyControllers');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.get('/get-company-details', authRecruiter,  getAddedCompany);

module.exports = router;


const express = require('express');
const router = express.Router();
const { CompanyUpdate } = require('../../controllers/recruitr/updateCompanyControllers');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');
 

router.put('/update-company', authRecruiter, CompanyUpdate);

module.exports = router;




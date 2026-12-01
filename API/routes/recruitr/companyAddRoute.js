const express = require('express');
const router = express.Router();
const { CompanyAdd } = require('../../controllers/recruitr/companyAddController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.post('/new-company', authRecruiter,  CompanyAdd);

module.exports = router;




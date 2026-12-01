const express = require('express');
const router = express.Router();

const { getCompanyRecruiters } = require('../../controllers/team-managment/getCompanyRecruitersControllers');
const authRecruiter = require('../../controllers/middleware/authRecruiter');

router.get( '/company-recruiters', authRecruiter, getCompanyRecruiters );

module.exports = router;
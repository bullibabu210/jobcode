
const express = require('express');
const router = express.Router();

const { updateRecruiter } = require('../../controllers/team-managment/editRecruiterController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');
const planRequired = require('../../controllers/middleware/planRequired');


router.put('/update-recruiter', authRecruiter,planRequired, updateRecruiter);

module.exports = router;

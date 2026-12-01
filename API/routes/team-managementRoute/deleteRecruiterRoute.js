
const express = require('express');
const router = express.Router();

const { deleteTeamMember } = require('../../controllers/team-managment/deleteRecruiterController');
const authRecruiter = require('../../controllers/middleware/authRecruiter');
const planRequired = require('../../controllers/middleware/planRequired');


router.delete('/delete-recruiter', authRecruiter,planRequired, deleteTeamMember);

module.exports = router;

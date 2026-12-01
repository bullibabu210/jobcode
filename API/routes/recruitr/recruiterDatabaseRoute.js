const express = require('express');
const router = express.Router();

const {createRecruiterDatabase} = require('../../controllers/recruitr/recruiterDatabaseController');

const authRecruiter  = require('../../controllers/middleware/authRecruiter');

router.post( '/create-recruiter-database', authRecruiter, createRecruiterDatabase
);

module.exports = router;
const express = require('express');
const router = express.Router();
const { GetRecruiterNotes } = require('../../controllers/recruitr/getnotesController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');

router.get('/get-notes', authRecruiter,  GetRecruiterNotes);

module.exports = router;

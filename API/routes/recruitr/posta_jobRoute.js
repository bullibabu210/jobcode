const express = require('express');
const router = express.Router();
const { PostAjob } = require('../../controllers/recruitr/postJobController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');


router.post('/post-job', authRecruiter, PostAjob);

module.exports = router;

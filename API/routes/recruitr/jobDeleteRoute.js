const express = require('express');
const router = express.Router();
const { deleteJob } = require('../../controllers/recruitr/deletejobController');


router.delete('/job-delete', deleteJob);

module.exports = router;

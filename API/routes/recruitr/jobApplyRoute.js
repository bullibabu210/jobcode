const express = require('express');
const router = express.Router();
const { applyJob } = require('../../controllers/recruitr/applyJobControllers');


router.post('/apply-job',  applyJob);

module.exports = router;


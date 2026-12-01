
const express = require('express');
const router = express.Router();
const { jobStatus } = require('../../controllers/recruitr/updateStatusControllers');


router.put('/status-updated',  jobStatus);

module.exports = router;

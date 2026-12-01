const express = require('express');
const router = express.Router();
const { workDetails } = require('../../controllers/workexpc/workExpController');


router.post('/work-details', workDetails);

module.exports = router;

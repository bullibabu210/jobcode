const express = require('express');
const router = express.Router();
const { getWorkExp } = require('../../controllers/workexpc/getworkExpController');


router.get('/get-work-details', getWorkExp);

module.exports = router;
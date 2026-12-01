
const express = require('express');
const router = express.Router();
const { updateworkDetails } = require('../../controllers/workexpc/updateworkExpController');


router.put('/update-work-details', updateworkDetails);

module.exports = router;

const express = require('express');
const router = express.Router();
const { deleteWorkDetails } = require('../../controllers/workexpc/deleteworkExpController');


router.delete('/delete-work-details', deleteWorkDetails);

module.exports = router;
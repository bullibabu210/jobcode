const express = require('express');
const router = express.Router();
const { getCurrentPostion } = require('../../controllers/basic-details/getCurrentController');


router.get('/get-current-postion', getCurrentPostion);

module.exports = router;
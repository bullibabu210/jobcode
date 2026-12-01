const express = require('express');
const router = express.Router();
const { getProfile_video } = require('../../controllers/basic-details/getProfileVideoController');


router.get('/get-profile-video', getProfile_video);

module.exports = router;
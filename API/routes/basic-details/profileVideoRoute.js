const express = require('express');
const router = express.Router();
const { videoProfileUpload } = require('../../controllers/basic-details/videoPforfileController');


router.put('/video-profile', videoProfileUpload);

module.exports = router;
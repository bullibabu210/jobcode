const express = require('express');
const router = express.Router();

const uploadMiddleware = require('../../controllers/middleware/skillGapUpload.middleware');

const {
    uploadResume: uploadResumeController
} = require('../../controllers/ai-tools/skillGapController');
const authUser = require('../../controllers/middleware/authUser');

router.post(
    '/skillgap-upload-resume',
    uploadMiddleware.single('resume'),
    authUser,
    uploadResumeController
);

module.exports = router;
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const controller = require('../../controllers/ai-tools/mockInterviewController');
const authUser = require('../../controllers/middleware/authUser');

const audioDirectory = path.join(
    process.cwd(),
    'uploads',
    'mock-interviews'
);

fs.mkdirSync(audioDirectory, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, audioDirectory);
    },
    filename: (req, file, cb) => {
        const uniqueName =
            `interview-${req.params.id}-${Date.now()}-${require('crypto').randomBytes(6).toString('hex')}`;

        const extension = path.extname(file.originalname).toLowerCase();

        cb(null, `${uniqueName}${extension}`);
    }
});

const uploadAudio = multer({
    storage,
    limits: {
        fileSize: 25 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            'audio/webm',
            'audio/webm;codecs=opus',
            'audio/ogg',
            'audio/ogg;codecs=opus',
            'audio/mp4',
            'audio/mpeg',
            'audio/wav',
            'audio/x-wav'
        ];

        if (
            allowedTypes.includes(file.mimetype) ||
            file.mimetype.startsWith('audio/')
        ) {
            return cb(null, true);
        }

        cb(new Error('Only audio files are allowed.'));
    }
});

console.log('Audio route handler check:', {
    authUser: typeof authUser,
    ensureInterviewUploadAccess: typeof controller.ensureInterviewUploadAccess,
    uploadAudio: typeof uploadAudio,
    uploadAnswerAudio: typeof controller.uploadAnswerAudio
});

// Dropdown APIs
router.get('/roles', controller.getRoles);
router.get('/types', controller.getInterviewTypes);

// Interview APIs
router.post('/start', authUser, controller.startInterview);
router.get('/history', authUser, controller.getInterviewHistory);

router.get('/:id', authUser, controller.getInterview);
router.post('/:id/answer', authUser, controller.saveAnswer);

// Audio upload
router.post(
    '/:id/answer-audio',
    authUser,
    controller.ensureInterviewUploadAccess,
    uploadAudio.single('audio'),
    controller.uploadAnswerAudio
    
);

router.post('/:id/complete', authUser, controller.completeInterview);
router.get('/:id/report', authUser, controller.getReport);
router.get('/performance', authUser, controller.getInterviewPerformance
);

module.exports = router;
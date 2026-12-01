
const express = require('express');
const multer = require('multer');

const {
  upload,
  analyzeResume
} = require('../../controllers/ai-tools/aiResumeAnalyzerController');

const router = express.Router();

router.post(
  '/analyze',
  (req, res, next) => {
    upload.single('resume')(req, res, error => {
      if (!error) return next();

      if (error instanceof multer.MulterError) {
        const message = error.code === 'LIMIT_FILE_SIZE'
          ? 'Resume file size must not exceed 5 MB.'
          : 'Unable to upload the resume. Please check the file and try again.';

        return res.status(400).json({
          success: false,
          message
        });
      }

      return res.status(400).json({
        success: false,
        message: error.message || 'Invalid resume file.'
      });
    });
  },
  analyzeResume
);

module.exports = router;

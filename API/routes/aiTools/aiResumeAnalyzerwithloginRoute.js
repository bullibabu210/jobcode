
const express = require('express');
const multer = require('multer');

const {
  upload,
  analyzeResumeLogin
} = require('../../controllers/ai-tools/aiResumeAnalyzerwithloginController');

const router = express.Router();

router.post(
  '/analyze-resume-with-login',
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
  analyzeResumeLogin
);

module.exports = router;

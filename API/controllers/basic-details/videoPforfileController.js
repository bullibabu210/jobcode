const multer = require('multer');
const path = require('path');
const fs = require('fs');
const DB = require('../../config/db');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/video-profile/');
  },
  
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueName + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['video/mp4', 'video/mpeg', 'video/quicktime'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only video files are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

// Main upload handler
const videoProfileUpload = (req, res) => {
  upload.single('video_profile')(req, res, async (err) => {
    if (err instanceof multer.MulterError || err) {
      return res.status(400).json({ message: err.message });
    }

    const file = req.file;
    const { video_profile_url, users_id } = req.body;

    if (!users_id) {
      return res.status(400).json({ message: 'Missing user ID' });
    }

    try {
      // Save uploaded video name to DB
      const [result] = await DB.execute(
        'UPDATE basic_details SET video_profile = ?, video_profile_url = ? WHERE users_id = ?',
        [file.filename, video_profile_url, users_id]
      );

        // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );


      return res.status(200).json({
        status: 200,
        message: 'Video uploaded successfully!',
        video: file.filename
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ message: 'Failed to save video info.' });
    }
  });
};

module.exports = { videoProfileUpload };

const multer = require('multer');
const path = require('path');
const fs = require('fs');
const DB = require('../../config/db');

// ---------------- Multer Config ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'user_img') {
      cb(null, 'uploads/profile/');  // Profile image folder
    } else {
      cb(new Error('Invalid fieldname'), false);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ---------------- Controller ----------------
const updateProfileImage = async (req, res) => {
  upload.single('user_img')(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ message: 'Multer error: ' + err.message });
    } else if (err) {
      return res.status(500).json({ message: 'Upload error: ' + err.message });
    }

    const users_id = req.body?.users_id;
    const user_img = req.file?.filename || null;

    if (!users_id || !user_img) {
      return res.status(400).json({ message: 'Missing user ID or profile image.' });
    }

    try {
      // Fetch current user details
      const [userData] = await DB.execute(
        'SELECT user_img FROM basic_details WHERE users_id = ?',
        [users_id]
      );

      const currentUser = userData[0];

      // Optionally delete old profile image if it exists
      if (currentUser.user_img) {
        const oldProfileImgPath = path.join('uploads/profile/', currentUser.user_img);
        if (fs.existsSync(oldProfileImgPath)) {
          fs.unlinkSync(oldProfileImgPath);  // Delete the old profile image
        }
      }

      // Update user profile image in the database
      await DB.execute(
        'UPDATE basic_details SET user_img = ? WHERE users_id = ?',
        [user_img, users_id]
      );

      // Optionally update the `updated_at` field in the users table
      await DB.execute(
        'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
        [users_id]
      );

      return res.status(200).json({
        status: 200,
        message: 'Profile image updated successfully.',
        updated_user_img: user_img,
      });
    } catch (error) {
      console.error('Database or File error:', error);
      return res.status(500).json({
        status: 500,
        message: 'An error occurred while updating the profile image.',
        error: error.message,
      });
    }
  });
};

module.exports = { updateProfileImage };

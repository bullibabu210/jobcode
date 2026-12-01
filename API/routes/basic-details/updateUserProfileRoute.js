const express = require('express');
const router = express.Router();
const { updateProfileImage } = require('../../controllers/basic-details/profilePicChangeController');


router.put('/update-user-profile', updateProfileImage);

module.exports = router;
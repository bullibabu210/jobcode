const express = require('express');
const router = express.Router();
const { getProfileCompletion } = require('../controllers/profilecompletion');

router.get('/completion/:users_id', getProfileCompletion);

module.exports = router;

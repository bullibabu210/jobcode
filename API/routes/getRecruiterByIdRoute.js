const express = require('express');
const router = express.Router();

const { getRecruiterById} = require('../controllers/recruitr/getRecruiterByIdController');

router.get('/get-RecruiterById', getRecruiterById);

module.exports = router;
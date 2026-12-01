const express = require('express');
const router = express.Router();
const { skillDetails } = require('../controllers/skillscontrollers/skillsController');


router.post('/skill-details', skillDetails);

module.exports = router;

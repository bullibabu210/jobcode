const express = require('express');
const router = express.Router();
const { getSkillDetails } = require('../../controllers/skillscontrollers/getSkillsControllers');


router.get('/get-skill-details', getSkillDetails);

module.exports = router;
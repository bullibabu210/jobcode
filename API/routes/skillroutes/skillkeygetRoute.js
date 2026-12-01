
const express = require('express');
const router = express.Router();
const { getKeySkills } = require('../../controllers/skillscontrollers/getKeySkillsControllers');


router.get('/get-keyskills', getKeySkills);

module.exports = router;
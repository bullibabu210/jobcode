const express = require('express');
const router = express.Router();
const {  keySkills } = require('../../controllers/skillscontrollers/keySkillsController');


router.post('/key-skills',  keySkills);

module.exports = router;
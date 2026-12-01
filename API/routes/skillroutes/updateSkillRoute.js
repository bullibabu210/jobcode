const express = require('express');
const router = express.Router();
const { updateSkillDetails } = require('../../controllers/skillscontrollers/editSkillControllers');


router.put('/update-skills', updateSkillDetails);

module.exports = router;

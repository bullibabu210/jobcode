const express = require('express');
const router = express.Router();
const { deleteSkillDetails } = require('../../controllers/skillscontrollers/deleteSkillSControllers');


router.delete('/delete-skills', deleteSkillDetails);

module.exports = router;

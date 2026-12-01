const express = require('express');
const router = express.Router();

// Import controller functions
const { createResume, addExperience, getResume, getJobTitles, getSkillList } = require('../../controllers/resumes/resumeController');

// Route to create a resume
router.post('/create-resume', createResume);
router.get('/get-postions', getJobTitles);
router.get('/get-skills-list', getSkillList);

// Route to add experience to an existing resume
router.post('/add-experience', addExperience);

// Route to fetch full resume details
router.get('/:resume_id', getResume);

module.exports = router;




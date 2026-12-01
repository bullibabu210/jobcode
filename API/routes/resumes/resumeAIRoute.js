const express = require('express');
const router = express.Router();

// Import controller functions
const { aiSuggest, autocomplete } = require('../../controllers/resumes/resumeAIController');

router.post("/ai-suggest", aiSuggest);
router.get("/autocomplete", autocomplete);

module.exports = router;
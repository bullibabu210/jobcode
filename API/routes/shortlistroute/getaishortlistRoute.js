const express = require("express");
const router = express.Router();
const { aishortlist_candidates } = require('../../controllers/shortlist/getaishortlistController');

router.get("/ats/shortlist", aishortlist_candidates);

module.exports = router;

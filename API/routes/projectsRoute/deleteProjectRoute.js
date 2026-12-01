const express = require('express');
const router = express.Router();
const { deleteProDetails } = require('../../controllers/projects/deleteController');


router.delete('/delete-project-details', deleteProDetails);

module.exports = router;
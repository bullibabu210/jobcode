
const express = require('express');
const router = express.Router();
const { deleteEduDetails } = require('../../controllers/education/deleteeduController');


router.delete('/delete-edu-details', deleteEduDetails);

module.exports = router;
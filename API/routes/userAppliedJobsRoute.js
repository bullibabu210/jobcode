const express = require('express');
const DB = require('../config/db')

const router = express.Router();
const { get_User_AppliedJobs } = require('./../controllers/userAppliedJobController');


router.get('/user-applied-jobs', get_User_AppliedJobs);

module.exports = router;
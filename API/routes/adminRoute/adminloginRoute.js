

const express = require('express');
const router = express.Router();
const { super_login } = require('../../controllers/admin/adminloginController');


router.post('/superadmin-login', super_login);

module.exports = router;
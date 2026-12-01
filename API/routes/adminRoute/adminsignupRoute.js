const express = require('express');
const router = express.Router();
const { superadmin_signup } = require('../../controllers/admin/adminsignupController');


router.post('/superadmin-signup', superadmin_signup);

module.exports = router;
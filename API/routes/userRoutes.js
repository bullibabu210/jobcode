const express = require('express');
const router = express.Router();
const { userSignup } = require('../controllers/userController');
const { body } = require('express-validator');

router.post('/signup', [
  body('name').notEmpty().withMessage('Name is required'),
  body('mobile').notEmpty().withMessage('Mobile is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
], userSignup);

module.exports = router;


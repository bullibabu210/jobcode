const { validationResult } = require('express-validator');
const bcrypt = require('bcrypt'); // or 'bcryptjs'
const DB = require('../config/db');

// Helper function to check if email or mobile exists
const fetchEmailOrID = async (data, isEmail = true) => {
  const sql = isEmail
    ? 'SELECT * FROM `users` WHERE `email` = ?'
    : 'SELECT `user_id`, `name`, `mobile`, `email` FROM `users` WHERE `user_id` = ?';

  const [rows] = await DB.execute(sql, [data]);
  return rows;
};

const fetchMobile = async (data, ismobile = true) => {
  const sql = ismobile
    ? 'SELECT * FROM `users` WHERE `mobile` = ?'
    : 'SELECT `user_id`, `name`, `mobile`, `email` FROM `users` WHERE `user_id` = ?';

  const [rows] = await DB.execute(sql, [data]);
  return rows;
};





const userSignup = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, mobile, email, password } = req.body;

    //Check if email is already registered
    const existingUser = await fetchEmailOrID(email, true);
    if (existingUser.length > 0) {
      return res.status(409).json({
        status: 409,
        message: 'Email is already registered. Please use a different email.',
      });
    }

   // Check if mobile already exists
  // Check if mobile already exists
const existingMobile = await fetchMobile(mobile);
if (existingMobile.length > 0) {
  return res.status(409).json({
    status: 409,
    message: 'Mobile number is already registered. Please use a different mobile number.',
  });
}


    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    await DB.execute(
      `INSERT INTO users (name, mobile, email, password) VALUES (?, ?, ?, ?)`,
      [name, mobile, email, hashedPassword]
    );

    const [registeredUser] = await DB.execute(
      `SELECT * FROM users WHERE email = ? AND mobile = ?`,
      [email, mobile]
    );

    res.status(200).json({
      status: 200,
      message: 'You have been successfully registered.',
      registeredUser
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({
      status: 500,
      message: 'An error occurred while registering. Please try again later.',
    });
  }
};


module.exports = { userSignup };

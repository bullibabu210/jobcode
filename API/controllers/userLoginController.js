const bcrypt = require('bcrypt');
const { createHash } = require('crypto');
const DB = require('../config/db');
const { generateToken } = require('../config/toke');

const userLogin = async (req, res, next) => {
  try {
    const { login, password } = req.body;

    // 1. Input Validation
    if (!login || !password) {
      return res.status(400).json({
        status: 400,
        message: 'Login and password are required.',
      });
    }

    // 2. Fetch user by email OR mobile
    const [users] = await DB.execute(
      'SELECT * FROM users WHERE email = ? OR mobile = ?',
      [login, login]
    );

    if (users.length === 0) {
      return res.status(401).json({ status: 401, message: 'User not found' });
    }

    const user = users[0];

    // 3. Verify password
    const verifyPassword = await bcrypt.compare(password, user.password);
    if (!verifyPassword) {
      return res.status(422).json({ status: 422, message: 'Incorrect password!' });
    }

    // 4. Generate tokens
    const access_token_user = generateToken({ id: user.user_id });
    const refresh_token_user = generateToken({ id: user.user_id }, false);

    // 5. Store hashed refresh token
    const md5Refresh = createHash('md5').update(refresh_token_user).digest('hex');

    const [result] = await DB.execute(
      'INSERT INTO user_refresh_tokens (users_id, refresh_token) VALUES (?, ?)',
      [user.user_id, refresh_token_user]
    );

    // 6. Login history count
    const [rows] = await DB.execute(
      'SELECT count(*) AS count FROM login_history WHERE userId_login = ?',
      [user.user_id]
    );
    const count = rows[0].count;

    // 7. Insert login history
    await DB.execute(
      'INSERT INTO login_history (last_login, userId_login) VALUES (?, ?)',
      [new Date(), user.user_id]
    );

    if (!result.affectedRows) {
      throw new Error('Failed to store refresh token.');
    }

    // 8. Success Response
    res.json({
      status: 200,
      access_token_user,
      refresh_token_user,
      username: user.name,
      users_id: user.user_id,
      is_first_login: count
    });

  } catch (err) {
    console.error('Login Error:', err);
    next(err);
  }
};

module.exports = { userLogin };

const bcrypt = require('bcrypt');
const { createHash } = require('crypto');
const DB = require('../config/db');
const { generateToken } = require('../config/toke');

const recruitLogin = async (req, res, next) => {
  try {

    let { email, password } = req.body;

    // 1️⃣ Input validation
    if (!email || !password) {
      return res.status(400).json({
        status: 400,
        message: 'Email and password are required'
      });
    }

    email = email.toLowerCase().trim();

    // 2️⃣ Fetch recruiter
    const [users] = await DB.execute(
      `SELECT recruit_id, name, password, com_id, role_id
       FROM recruit_login
       WHERE email = ?`,
      [email]
    );

    if (!users.length) {
      return res.status(422).json({
        status: 422,
        message: 'Invalid email or password'
      });
    }

    const user = users[0];

    // 3️⃣ Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(422).json({
        status: 422,
        message: 'Invalid email or password'
      });
    }

    // 4️⃣ Generate tokens with full payload
    const access_token_recruit = generateToken(
      {
        recruit_id: user.recruit_id,
        com_id: user.com_id,
        role_id: user.role_id
      },
      true
    );

    const refresh_token_recruit = generateToken(
      {
        recruit_id: user.recruit_id
      },
      false
    );

    // 5️⃣ Hash refresh token before storing
    const hashedRefreshToken = createHash('sha256')
      .update(refresh_token_recruit)
      .digest('hex');

    await DB.execute(
      `INSERT INTO user_refresh_tokens (recruit_id, refresh_token)
       VALUES (?, ?)`,
      [user.recruit_id, hashedRefreshToken]
    );

    // 6️⃣ Check first login
    const [rows] = await DB.execute(
      `SELECT COUNT(*) AS count
       FROM recruit_login_history
       WHERE recruit_id = ?`,
      [user.recruit_id]
    );

    const is_first_login = rows[0].count === 0;

    // 7️⃣ Insert login history
    await DB.execute(
      `INSERT INTO recruit_login_history (recruit_id, last_login)
       VALUES (?, ?)`,
      [user.recruit_id, new Date()]
    );

    // 8️⃣ Success response
    return res.status(200).json({
      status: 200,
      access_token_recruit,
      refresh_token_recruit,
      recruit_id: user.recruit_id,
      recruitname: user.name,
      role_id: user.role_id,
      com_id: user.com_id,
      is_first_login
    });

  } catch (err) {
    console.error('Recruit Login Error:', err);
    next(err);
  }
};

module.exports = { recruitLogin };
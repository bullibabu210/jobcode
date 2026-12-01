const bcrypt = require('bcrypt');
const { createHash } = require('crypto');
const DB = require('../../config/db');
const { generateToken } = require('../../config/recurtertoke');

const getSignupDetails = async (req, res, next) => {
  try {
    const { login, password } = req.body;

    // 1️⃣ Validate Input
    if (!login || !password) {
      return res.status(400).json({
        status: 400,
        message: 'Login and password are required.'
      });
    }

    // 2️⃣ Fetch recruiter with required fields
    const [users] = await DB.execute(
      `SELECT recruit_id, name, email, password, role_id, com_id
       FROM recruit_login
       WHERE email = ?`,
      [login]
    );

    if (users.length === 0) {
      return res.status(422).json({
        status: 422,
        message: 'User not found'
      });
    }

    const user = users[0];

    // 3️⃣ Verify Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(422).json({
        status: 422,
        message: 'Incorrect password'
      });
    }

    // 4️⃣ Prepare JWT Payload (🔥 IMPORTANT FIX)
    const tokenPayload = {
      recruit_id: user.recruit_id,
      role_id: user.role_id,
      com_id: user.com_id
    };

    const access_token_recruit = generateToken(tokenPayload);
    const refresh_token_recruit = generateToken(tokenPayload, false);

    // 5️⃣ Hash Refresh Token (Secure Way - SHA256)
    const hashedRefreshToken = createHash('sha256')
      .update(refresh_token_recruit)
      .digest('hex');

    await DB.execute(
      `INSERT INTO recruit_refresh_tokens (recruit_id, refresh_token)
       VALUES (?, ?)`,
      [user.recruit_id, hashedRefreshToken]
    );

    // 6️⃣ Check First Login
    const [rows] = await DB.execute(
      `SELECT COUNT(*) AS count
       FROM recruit_login_history
       WHERE recruit_id = ?`,
      [user.recruit_id]
    );

    const isFirstLogin = rows[0].count === 0;

    // 7️⃣ Insert Login History
    await DB.execute(
      `INSERT INTO recruit_login_history (last_login, recruit_id)
       VALUES (?, ?)`,
      [new Date(), user.recruit_id]
    );

    // 8️⃣ Success Response
    return res.status(200).json({
      status: 200,
      access_token_recruit,
      refresh_token_recruit,
      recruitname: user.name,
      recruit_id: user.recruit_id,
      role_id: user.role_id,
      com_id: user.com_id,
      is_first_login: isFirstLogin
    });

  } catch (err) {
    console.error('Login Error:', err);
    return res.status(500).json({
      status: 500,
      message: 'Login failed'
    });
  }
};

module.exports = { getSignupDetails };
const bcrypt = require('bcrypt');
const { createHash } = require('crypto');
const DB = require('../../config/db');
const { generateToken } = require('../../config/toke');

const super_login = async (req, res, next) => {
  try {
    const { login, password, rememberMe } = req.body;

    // 1. Input Validation
    if (!login || !password) {
      return res.status(400).json({
        status: 400,
        message: 'Login and password are required.',
      });
    }

    console.log('Login:', login);  // Debugging line
    console.log('Password:', password);  // Debugging line
    console.log('RememberMe:', rememberMe);  // Debugging line

    // 2. Fetch user by email
    const [users] = await DB.execute(
      'SELECT * FROM admin_users WHERE email = ?',
      [login]
    );

    console.log('Users fetched:', users); // Log users array to ensure user is found

    if (users.length === 0) {
      return res.status(401).json({ status: 401, message: 'User not found' });
    }

    const user = users[0];  // Get the first user (there should only be one)
    
    console.log('User:', user);  // Log the user object to see its structure

    // Check if the admin_id exists
    if (!user.admin_id) {
      return res.status(500).json({ status: 500, message: 'User ID is missing in the database.' });
    }

    // 3. Verify password
    const verifyPassword = await bcrypt.compare(password, user.password);
    if (!verifyPassword) {
      return res.status(422).json({ status: 422, message: 'Incorrect password!' });
    }

    // 4. Generate tokens
    const access_token_user = generateToken({ id: user.admin_id });
    const refresh_token_user = generateToken({ id: user.admin_id }, false);

    // 5. Store hashed refresh token
    const md5Refresh = createHash('md5').update(refresh_token_user).digest('hex');

   

    const [result] = await DB.execute(
      'INSERT INTO admin_refresh_tokens (superadmin_user_id, refresh_token_user) VALUES (?, ?)',
      [user.admin_id, md5Refresh]  // Ensure the admin_id and md5Refresh are not undefined
    );

    // 6. Success Response
    res.json({
      status: 200,
      access_token_user,
      refresh_token_user,
      username: user.name,
      admin_id: user.admin_id,
      is_first_login: true  // Replace this with actual logic if needed
    });

  } catch (err) {
    console.error('Login Error:', err);
    next(err);
  }
};





module.exports = { super_login };

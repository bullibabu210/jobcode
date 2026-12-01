const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const DB = require('../../config/db');
const dotenv = require('dotenv');
dotenv.config();

const superadmin_signup = async (req, res, next) => {
    try {
        // Destructure the incoming request body
        const { name, email, password } = req.body;

        // Check if email is provided
        if (!email) {
            return res.status(400).json({ status: 400, message: 'Email is required.' });
        }

        // Check if password is provided
        if (!password) {
            return res.status(400).json({ status: 400, message: 'Password is required.' });
        }

        // Hash the password
        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(password, saltRounds);

        // Check if the email already exists in the database
        const [existingUser] = await DB.execute('SELECT * FROM admin_users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ status: 400, message: 'Email is already in use.' });
        }

        // Insert the new admin user into the database
        const [result] = await DB.execute(
            'INSERT INTO admin_users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashPassword]
        );

        // Create a JWT token (you can include any additional claims in the payload as needed)
        const token = jwt.sign(
            { id: result.insertId, email },  // You can include more details in the payload as necessary
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
        );

        // Respond with success
        res.status(200).json({
            status: 200,
            message: 'You have been successfully registered.',
            userid: result.insertId,
            token,
        });

    } catch (err) {
        console.error('Error during signup:', err);

        // Handle specific database error (duplicate entry)
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ status: 400, message: 'Email already exists.' });
        }

        // Handle any other unexpected errors
        res.status(500).json({ status: 500, message: 'An error occurred during registration.' });
        next(err);
    }
};

module.exports = { superadmin_signup };

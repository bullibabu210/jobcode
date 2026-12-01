require('dotenv').config(); // ✅ Load environment variables from .env

const DB = require('../config/db');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');

const updatePassword = async (req, res, next) => {
        try {
            const { token, password } = req.body; // Expecting a token and new password in the body of the request
    
            if (!token || !password) {
                return res.status(400).json({ message: 'Token and password are required.' });
            }
    
            // Verify the JWT token and extract the userId
            jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
                if (err) {
                    return res.status(400).json({ message: 'Invalid or expired token.' });
                }
    
                const userId = decoded.userId;
    
                // Validate the new password (basic length check here, you can add more validation like complexity)
                if (password.length < 6) {
                    return res.status(400).json({ message: 'Password must be at least 8 characters long.' });
                }
    
                // Hash the new password before saving it to the database
                const hashedPassword = await bcrypt.hash(password, 8); // You can adjust the salt rounds as needed
    
                // Update the user's password in the database
                const [result] = await DB.execute(
                    `UPDATE users SET password = ? WHERE user_id = ?`,
                    [hashedPassword, userId]
                );
    
                if (result.affectedRows === 0) {
                    return res.status(404).json({ message: 'User not found.' });
                }
    
                // Respond with success message
                res.status(200).json({ message: 'Password updated successfully.' });
            });
        } catch (err) {
            console.error(err);
            next(err);
        }
    };

module.exports = { updatePassword };

require('dotenv').config(); // ✅ Load environment variables from .env

const DB = require('../config/db');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const forgotPassword = async (req, res, next) => {
    try {
        const email = req.body.email;

        if (!email) {
            return res.status(400).json({ message: 'Email is required.' });
        }

        // Query the database for the user by email
        const [rows] = await DB.execute(
            `SELECT user_id, email FROM users WHERE email = ?`,
            [email]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Email not found.' });
        }

        const userId = rows[0].user_id;

        // ✅ Check if JWT_SECRET is defined
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not defined in environment variables');
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        const resetLink = `http://localhost:4200/reset-password/${token}`;

        // Configure nodemailer transporter
        const transporter = nodemailer.createTransport({
                host: "mail.findlyjob.com",
                port: 587,
                secure: false, // false for STARTTLS (587), true for SSL (465)
                auth: {
                    user: "no-reply@findlyjob.com", // full email
                    pass: "Temp@2025"
                },
                tls: {
                    rejectUnauthorized: false // optional, can help with self-signed certs
                }
        });

        const emailHTML = `
            <html>
                <head>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            background-color: #f5f5f5;
                            color: #333;
                            padding: 20px;
                        }
                        table {
                            width: 100%;
                            max-width: 600px;
                            margin: 0 auto;
                            background-color: #fff;
                            border-radius: 8px;
                            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                        }
                        td {
                            padding: 15px;
                            text-align: center;
                        }
                        .reset-btn {
                            background-color: #007bff;
                            color: white;
                            padding: 10px 20px;
                            font-size: 16px;
                            text-decoration: none;
                            border-radius: 5px;
                            display: inline-block;
                            margin-top: 20px;
                            color:#fff;
                        }
                        .footer {
                            font-size: 12px;
                            color: #888;
                            margin-top: 30px;
                        }
                        .footer p {
                            margin: 5px 0;
                        }
                    </style>
                </head>
                <body>
                    <table border="0" cellpadding="10" cellspacing="0">
                        <tr>
                            <td>
                                <h2>Password Reset Request</h2>
                                <p>We received a request to reset your password. Please click the button below to reset it:</p>
                                <a href="${resetLink}" class="reset-btn" style="color:#fff;">Reset Password</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>If you did not request this, please ignore this email. Your password will not be changed.</p>
                            </td>
                        </tr>
                        <tr >
                            <td class="footer" align="left" >
                                <p><b>Thanks & Regards,</b></p>
                                <p>FindlyJobs</p>
                                <p>+91 6301173184</p>
                                <p><a href="mailto:info@findlyjob.com">info@findlyjob.com</a></p>
                            </td>
                        </tr>
                    </table>
                </body>
            </html>
        `;

        // Send email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Password Reset',
            html: emailHTML,
        }).catch(err => {
            console.error('Error sending email:', err);
            return res.status(500).json({ message: 'Failed to send reset email.' });
        });

        res.status(200).json({ message: 'Password reset link sent.' });

    } catch (err) {
        console.error(err);
        next(err);
    }
};

module.exports = { forgotPassword };

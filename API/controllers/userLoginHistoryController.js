const DB = require('../config/db');

const userLoginHistory = async (req, res, next) => {
    try {
         const userId = req.query.userid;

        if (!userId) {
            return res.status(400).json({ status: 400, message: 'User ID is required' });
        }

        const [result] = await DB.execute(
            `SELECT * FROM login_history WHERE userId_login = ?`, [userId]
        );

        res.json({
            status: 200,
            message: 'User login history retrieved successfully.',
            result,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { userLoginHistory };

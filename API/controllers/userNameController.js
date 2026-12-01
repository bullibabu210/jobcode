const DB = require('../../config/db');

const getCurrentPostion = async (req, res, next) => {
    try {
        const [result] = await DB.execute(
            `SELECT email, mobile, updated_at FROM users where user_id = ?`
        );

        return res.status(200).json({
            status: 200,
            message: 'Details fetched successfully!.',
            result
        });

    } catch (error) {
        console.error('Database error:', error);
        return res.status(500).json({
            status: 500,
            message: 'Database error occurred.',
            error: error.message
        });
    }
};

module.exports = { getCurrentPostion };

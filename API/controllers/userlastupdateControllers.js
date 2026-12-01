const DB = require('../config/db');

const getLastTime = async (req, res, next) => {
    try {
        const { user_id } = req.query;  // Retrieve user_id from query parameters

       
        
        if (!user_id) {
            return res.status(400).json({
                status: 400,
                message: 'User ID is required.',
            });
        }

        // Query database for the updated_at field based on the user_id
        const [result] = await DB.execute(
            `SELECT updated_at FROM users WHERE user_id = ?`, [user_id]
        );

        // Check if the user was found
        if (result.length === 0) {
            return res.status(404).json({
                status: 404,
                message: 'User not found.',
            });
        }

        // Return the result in a structured format
        return res.status(200).json({
            status: 200,
            message: 'Last update time fetched successfully!',
            updated_at: result[0].updated_at,  // Return only the `updated_at` field (first row)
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

module.exports = { getLastTime };

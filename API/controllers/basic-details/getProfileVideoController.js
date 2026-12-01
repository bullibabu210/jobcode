const DB = require('../../config/db');

const getProfile_video = async (req, res, next) => {
    try {
        const { users_id } = req.query;

        // Check if users_id is missing
        if (!users_id) {
            return res.status(400).json({
                status: 400,
                message: 'User ID is required.',
            });
        }

        // Fetch the video profile from the database
        const [result] = await DB.execute(
            `SELECT video_profile FROM basic_details WHERE users_id = ?`,[users_id]
        );

        // If no result is found for the given users_id
        if (result.length === 0) {
            return res.status(404).json({
                status: 404,
                message: 'No profile video found for the given user ID.',
            });
        }

        // Return the profile video
        return res.status(200).json({
            status: 200,
            message: 'Profile video fetched successfully!',
            result,
        });

    } catch (error) {
        console.error(`Error fetching profile video for user ${req.params.users_id}:`, error);

        // Return the error response in case of a database issue
        return res.status(500).json({
            status: 500,
            message: 'Database error occurred.',
            error: error.message,
        });
    }
};

module.exports = { getProfile_video };

const path = require('path');
const DB = require('../../config/db');

const updateProfileSummary = async (req, res) => {
    try {
        const { user_summary, users_id } = req.body;

        if (!user_summary || !users_id) {
            return res.status(400).json({ message: 'Missing required fields: user_summary or users_id' });
        }

        const [result] = await DB.execute(
            `UPDATE basic_details SET user_summary = ? WHERE users_id = ?`,
            [user_summary, users_id]
        );

          // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );


        return res.status(200).json({
            status: 200,
            message: 'Profile summary updated successfully.',
            result
        });

    } catch (error) {
        console.error('Database error:', error);
        return res.status(500).json({
            status: 500,
            message: 'An error occurred while updating the profile summary.'
        });
    }
};

module.exports = { updateProfileSummary };

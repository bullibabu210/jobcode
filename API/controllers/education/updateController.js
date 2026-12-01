const DB = require('../../config/db');

const educationDetailsUpdated = async (req, res, next) => {
    try {
        const { id, user_edu, user_uni, user_course, user_spe, user_dur_start, user_dur_end,  coure_type, user_grading, users_id } = req.body;

            if (!id || !user_edu || !user_uni || !users_id) {
                return res.status(400).json({
                    status: 400,
                    message: 'Missing required fields in the request body.'
                });
            }

            const [result] = await DB.execute(
                `UPDATE education_details SET
                    user_edu = ?,
                    user_uni = ?,
                    user_course = ?,
                    user_spe = ?,
                    user_dur_start = ?,
                    user_dur_end = ?,
                    coure_type = ?,     -- also corrected spelling here
                    user_grading = ?
                WHERE id = ? AND users_id = ?`,
                [
                    user_edu, 
                    user_uni, 
                    user_course,
                    user_spe, 
                    user_dur_start, 
                    user_dur_end, 
                    coure_type, 
                    user_grading,
                    id,
                    users_id
                ]
            );


        if (result.affectedRows === 0) {
                return res.status(404).json({
                    status: 404,
                    message: 'No education record found to update.'
            });
        }

          // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );




        return res.status(200).json({
            status: 200,
            message: 'Education details updated successfully!.',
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

module.exports = { educationDetailsUpdated };

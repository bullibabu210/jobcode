const DB = require('../../config/db');

const educationDetails = async (req, res, next) => {
    try {
        const { user_edu, user_uni, user_course, user_spe, user_dur_start, user_dur_end,  coure_type, user_grading, users_id } = req.body;

            if (!user_edu || !user_uni || !users_id) {
                return res.status(400).json({
                    status: 400,
                    message: 'Missing required fields in the request body.'
                });
            }

        const [result] = await DB.execute(
            `INSERT education_details (user_edu, user_uni, user_course, user_spe, user_dur_start, user_dur_end,  coure_type, user_grading, users_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [user_edu, user_uni, user_course??null, user_spe??null, user_dur_start??null, user_dur_end??null, coure_type, user_grading, users_id]
        );

          // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );


        return res.status(200).json({
            status: 200,
            message: 'Education details inserted successfully.',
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

module.exports = { educationDetails };

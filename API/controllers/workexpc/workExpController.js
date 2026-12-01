const DB = require('../../config/db');

const workDetails = async (req, res, next) => {
    try {
        const { designation, employment_type,  current_company, start_date, end_date, job_details, users_id } = req.body;

            if (
                !designation || !employment_type || !current_company || !job_details || !users_id
            ) {
                return res.status(400).json({
                    status: 400,
                    message: 'Missing required fields in the request body.'
                });
            }

        const [result] = await DB.execute(
            `INSERT work_experience (designation, employment_type, current_company, start_date, end_date, job_details, users_id) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [designation, employment_type,  current_company, start_date, end_date ??null, job_details, users_id]
        );


          // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );



        return res.status(200).json({
            status: 200,
            message: 'Work experience details inserted successfully.',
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

module.exports = { workDetails };

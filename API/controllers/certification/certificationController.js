const DB = require('../../config/db');

const certificationDetails = async (req, res, next) => {
    try {
        const { cer_name, cer_completed, cer_url, cer_valid_start, cer_valid_end, users_id } = req.body;

            if (!cer_name || !cer_completed || !cer_url || !cer_valid_start || !users_id) {
                return res.status(400).json({
                    status: 400,
                    message: 'Missing required fields in the request body.'
                });
            }

        const [result] = await DB.execute(
            `INSERT certification (cer_name, cer_completed, cer_url, cer_valid_start, cer_valid_end, users_id) VALUES (?, ?, ?, ?, ?, ?)`,
            [cer_name, cer_completed, cer_url, cer_valid_start, cer_valid_end??null, users_id]
        );

          // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );



        return res.status(200).json({
            status: 200,
            message: 'Certification details inserted successfully.',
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

module.exports = { certificationDetails };

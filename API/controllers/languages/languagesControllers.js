const DB = require('../../config/db');

const languageDetails = async (req, res, next) => {
    try {
        const { lang_name, lang_profi, lang_read, lang_write, lang_speak, users_id } = req.body;

            if (!lang_name || !users_id) {
                return res.status(400).json({
                    status: 400,
                    message: 'Missing required fields in the request body.'
                });
            }

        const [result] = await DB.execute(
            `INSERT language_details (lang_name, lang_profi, lang_read, lang_write, lang_speak, users_id) VALUES (?, ?, ?, ?, ?, ?)`,
            [lang_name, lang_profi, lang_read, lang_write, lang_speak, users_id]
        );

          // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );


        return res.status(200).json({
            status: 200,
            message: 'Language added successfully!.',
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

module.exports = { languageDetails };

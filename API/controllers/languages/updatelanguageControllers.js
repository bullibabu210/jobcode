const DB = require('../../config/db');

const languageDetailsUpdate = async (req, res, next) => {
    try {
        const { id, lang_name, lang_profi, lang_read, lang_write, lang_speak, users_id } = req.body;

        // Validate required fields
        if (!id || !lang_name || !users_id) {
            return res.status(400).json({
                status: 400,
                message: 'Missing required fields in the request body.'
            });
        }

        // Update language_details
        const [result] = await DB.execute(
            `UPDATE language_details 
             SET lang_name = ?, lang_profi = ?, lang_read = ?, lang_write = ?, lang_speak = ?, users_id = ? 
             WHERE id = ?`,
            [lang_name, lang_profi, lang_read, lang_write, lang_speak, users_id, id]
        );

        // Update updated_at in users table
        await DB.execute(
            'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
            [users_id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Language details updated successfully!',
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

module.exports = { languageDetailsUpdate };

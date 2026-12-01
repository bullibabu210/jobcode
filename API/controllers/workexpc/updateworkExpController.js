const DB = require('../../config/db');

const updateworkDetails = async (req, res, next) => {
    try {
        const {
            designation,
            employment_type,
            current_company,
            start_date,
            end_date,
            job_details,
            users_id,
            id
        } = req.body;

        if (
            !designation ||
            !employment_type ||
            !current_company ||
            !start_date ||
            !end_date ||
            !job_details ||
            !users_id ||
            !id // We need this to know which record to update
        ) {
            return res.status(400).json({
                status: 400,
                message: 'Missing required fields in the request body.',
            });
        }

        const [result] = await DB.execute(
            `UPDATE work_experience SET
                designation = ?,
                employment_type = ?,
                current_company = ?,
                start_date = ?,
                end_date = ?,
                job_details = ?
             WHERE id = ? AND users_id = ?`,
            [
                designation,
                employment_type,
                current_company,
                start_date,
                end_date,
                job_details,
                id,
                users_id,
            ]
        );

        // Update the users table updated_at column
        await DB.execute(
            'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
            [users_id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Work experience details updated successfully.',
            result,
        });
    } catch (error) {
        console.error('Database error:', error);
        return res.status(500).json({
            status: 500,
            message: 'Database error occurred.',
            error: error.message,
        });
    }
};

module.exports = { updateworkDetails };

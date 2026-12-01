const DB = require('../../config/db');

const skillDetails = async (req, res, next) => {
    try {
        const { soft_name, soft_ver, last_used, exp_years, exp_months, users_id } = req.body;

        const [result] = await DB.execute(
            `INSERT skill_details (soft_name, soft_ver, last_used, exp_years, exp_months, users_id) VALUES (?, ?, ?, ?, ?, ?)`,
            [soft_name, soft_ver ?? null, last_used, exp_years, exp_months, users_id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Skills details inserted successfully.',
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

module.exports = { skillDetails };

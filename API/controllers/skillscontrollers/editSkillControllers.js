const DB = require('../../config/db');

const updateSkillDetails = async (req, res, next) => {
    try {
        const { id, soft_name, soft_ver, last_used, exp_years, exp_months, users_id } = req.body;

        // Check if ID is provided
        if (!id) {
            return res.status(400).json({
                status: 400,
                message: 'Skill ID is required to update the skill details.'
            });
        }

        const [result] = await DB.execute(
            `UPDATE skill_details 
            SET soft_name = ?, soft_ver = ?, last_used = ?, exp_years = ?, exp_months = ?, users_id = ? 
            WHERE id = ?`,
            [soft_name, soft_ver ?? null, last_used, exp_years, exp_months, users_id, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 404,
                message: 'Skill details not found for the given ID.'
            });
        }

        return res.status(200).json({
            status: 200,
            message: 'Skill details updated successfully.',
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

module.exports = { updateSkillDetails };

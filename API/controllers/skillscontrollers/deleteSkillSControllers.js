const DB = require('../../config/db');

const deleteSkillDetails = async (req, res, next) => {
    try {
        const { id } = req.query;

        // Check if ID and users_id are provided
        if (!id) {
            return res.status(400).json({
                status: 400,
                message: 'Both skill ID and user ID are required to delete the skill details.'
            });
        }

        const [result] = await DB.execute(
            `DELETE FROM skill_details WHERE id = ?`,
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 404,
                message: 'Skill details not found for the given ID.'
            });
        }

        return res.status(200).json({
            status: 200,
            message: 'Skill details deleted successfully.',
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

module.exports = { deleteSkillDetails };

const DB = require('../../config/db');

const deleteEduDetails = async (req, res, next) => {
    try {
        const { id } = req.query;

        // Validate required fields
        if (!id) {
            return res.status(400).json({
                status: 400,
                message: 'Missing required fields: id',
            });
        }

        // Attempt to delete the work experience
        const [result] = await DB.execute(
            `DELETE FROM education_details WHERE id = ?`,
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 404,
                message: 'No education found with the given id and users_id.',
            });
        }

      

        return res.status(200).json({
            status: 200,
            message: 'Education details deleted successfully.',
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

module.exports = { deleteEduDetails };

const DB = require('../../config/db');

const GetCompaniesName = async (req, res) => {
    try {
        const { recruiter_id } = req.query;

        if (!recruiter_id) {
            return res.status(400).json({
                status: 400,
                message: 'recruiter_id is required in query parameters.',
            });
        }

        const [rows] = await DB.execute(
            `SELECT id, com_name FROM add_company WHERE recruiter_id = ?;`,
            [recruiter_id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Companies fetched successfully.',
            companies: rows,
        });

    } catch (error) {
        console.error('Database error:', error);
        return res.status(500).json({
            status: 500,
            message: 'An error occurred while fetching companies.',
        });
    }
};

module.exports = { GetCompaniesName };

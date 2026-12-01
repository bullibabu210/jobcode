const DB = require('../../config/db');

const getJobDetailsID = async (req, res, next) => {
    try {
        const { job_id, recruiter_id } = req.query;

        // Validate recruiter_id
        if (!job_id || !recruiter_id) {
            return res.status(400).json({
                status: 400,
                message: 'Missing and Job id recruiter_id in request query.',
            });
        }

        // Get all job details for the given recruiter_id
        const [result] = await DB.execute(
            `SELECT * FROM post_job WHERE job_id = ? and recruiter_id = ?`,
            [job_id, recruiter_id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Job details fetched successfully.',
            result,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: 500,
            message: 'Database error occurred.',
            error: error.message
        });
    }
};

module.exports = { getJobDetailsID }

const DB = require('../../config/db');

const deleteJob = async (req, res, next) => {
    try {
        const { job_id, recruiter_id } = req.query;

        // Validate recruiter_id & job_id
        if (!job_id || !recruiter_id) {
            return res.status(400).json({
                status: 400,
                message: 'Missing job_id or recruiter_id in request query.',
            });
        }

        // Delete job details for the given recruiter_id and job_id
        const [result] = await DB.execute(
            `DELETE FROM post_job WHERE job_id = ? AND recruiter_id = ?`,
            [job_id, recruiter_id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 404,
                message: 'Job not found or you are not authorized to delete this job.',
            });
        }

        return res.status(200).json({
            status: 200,
            message: 'Job deleted successfully.',
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 500,
            message: 'Database error occurred.',
            error: error.message
        });
    }
};

module.exports = { deleteJob };

const DB = require('../../config/db')

const getAppliedJobs = async (req, res , next )=>{
    try {
       const { recruiter_id } = req.query;

       if (!recruiter_id) {
            return res.status(400).json({
               status: 400,
               message: 'Missing recruiter_id in request query.',
            });
       }

       const [rows] = await DB.execute(
            `SELECT 
                us.name,
                us.email,
                us.mobile,
                bd.resume_upload,
                aj.status,
                aj.created_at,
                pj.job_title,
                aj.user_id,
                pj.job_id

            FROM 
                users us
            JOIN 
                applied_jobs aj ON aj.user_id = us.user_id
            LEFT JOIN
                basic_details bd ON bd.users_id = us.user_id
            LEFT JOIN
                post_job pj ON pj.job_id = aj.job_id
            WHERE
                aj.recruiter_id = ?;`,
            [recruiter_id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Applied candidate details fetched successfully.',
            result: rows
        });

    } catch (error) {
        console.error(error);  // safer logging
        return res.status(500).json({
            status: 500,
            message: 'Database error occurred.',
            error: error.message
        });
    }
}

module.exports = { getAppliedJobs } 
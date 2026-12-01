const DB = require('../../config/db');

const aishortlist_candidates = async (req, res) => {
    try {
        const { recruiter_id } = req.query;

        // ✅ REQUIRED validation
        if (!recruiter_id) {
            return res.status(400).json({
                status: 400,
                message: 'recruiter_id is required'
            });
        }

      const [result] = await DB.execute(
  `SELECT 
      ASL.*,                     -- all columns from ats_shortlist
      U.name AS name,
      U.email AS email,
      U.mobile AS mobile,
      B.user_position AS user_position,
      B.resume_upload AS resume_upload
    FROM ats_shortlist AS ASL
    JOIN users U ON ASL.candidate_id = U.user_id        -- join users
    JOIN basic_details B ON ASL.candidate_id = B.users_id -- join basic details
    WHERE ASL.recruiter_id = ?`,
  [recruiter_id]
);


        return res.status(200).json({
            status: 200,
            message: 'Details fetched successfully!',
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

module.exports = { aishortlist_candidates };

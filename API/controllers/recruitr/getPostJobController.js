const DB = require('../../config/db');

const getPostJobDetails = async (req, res, next) => {
  try {

    const { recruiter_id } = req.query;

    // Validate recruiter_id
    if (!recruiter_id) {
      return res.status(400).json({
        status: 400,
        message: 'Missing recruiter_id in request query.',
      });
    }

    /* =========================================
       GET ALL JOBS
    ========================================= */

    const [result] = await DB.execute(
      `
      SELECT *
      FROM post_job
      WHERE recruiter_id = ?
      ORDER BY created_at DESC
      `,
      [recruiter_id]
    );

    /* =========================================
       TOTAL JOBS COUNT
    ========================================= */

    const [totalJobsResult] = await DB.execute(
      `
      SELECT COUNT(*) AS totalJobs
      FROM post_job
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    const totalJobs =
      totalJobsResult[0]?.totalJobs || 0;

    /* =========================================
       EXPIRED JOBS COUNT
    ========================================= */

    const [expiredJobsResult] = await DB.execute(
      `
      SELECT COUNT(*) AS expiredJobs
      FROM post_job
      WHERE recruiter_id = ?
        AND last_date < CURDATE()
      `,
      [recruiter_id]
    );

    const expiredJobs =
      expiredJobsResult[0]?.expiredJobs || 0;

    /* =========================================
       ACTIVE JOBS COUNT
    ========================================= */

    const [activeJobsResult] = await DB.execute(
      `
      SELECT COUNT(*) AS activeJobs
      FROM post_job
      WHERE recruiter_id = ?
        AND last_date >= CURDATE()
      `,
      [recruiter_id]
    );

    const activeJobs =
      activeJobsResult[0]?.activeJobs || 0;

    return res.status(200).json({
      status: 200,
      message: 'Job details fetched successfully.',

      counts: {
        totalJobs,
        activeJobs,
        expiredJobs
      },

      result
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

module.exports.getPostJobDetails =
  getPostJobDetails;
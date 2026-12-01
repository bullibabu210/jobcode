const DB = require('../../config/db');

const applyJob = async (req, res, next) => {
  try {
    const { user_id, job_id, recruiter_id,  status } = req.body;

     // Default status to 'pending' if not provided
    const applicationStatus = status || 'pending';

    // Check for required job_id
    if (!job_id) {
      return res.status(400).json({
        status: 400,
        message: 'Job ID is required.',
      });
    }

    // Check if the user has already applied for the same job
    const [existingApplication] = await DB.execute(`
      SELECT * FROM applied_jobs 
      WHERE user_id = ? AND job_id = ?
    `, [user_id, job_id]);

    if (existingApplication.length > 0) {
      return res.status(400).json({
        status: 400,
        message: 'You have already applied for this job.',
      });
    }

    // Proceed with the insert if no existing application
    const [result] = await DB.execute(`
      INSERT INTO applied_jobs (user_id, job_id, recruiter_id, status) 
      VALUES (?, ?, ?, ?)
    `, [user_id, job_id, recruiter_id, applicationStatus]);

    // Check if insert was successful
    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: 404,
        message: 'Failed to apply for the job.',
      });
    }

    return res.status(200).json({
      status: 200,
      message: 'Job application submitted successfully.',
      result: result, // The result object contains information about the insertion
    });

  } catch (error) {
    console.error('jobDetailsbyID error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Database error occurred.',
      error: error.message,
    });
  }
};

module.exports = { applyJob };

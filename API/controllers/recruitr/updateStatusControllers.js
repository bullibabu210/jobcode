const DB = require('../../config/db');

const jobStatus = async (req, res, next) => {
  try {
    const { status, job_id } = req.body;

    if (!status || !job_id) {
      return res.status(400).json({
        status: 400,
        message: 'Missing required fields: status or job_id.',
      });
    }

    const [result] = await DB.execute(`
      UPDATE applied_jobs 
      SET status = ? 
      WHERE job_id = ?
    `, [status, job_id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: 404,
        message: 'No application found with the provided job_id.',
      });
    }

    return res.status(200).json({
      status: 200,
      message: 'Status updated successfully!',
      result,
    });

  } catch (error) {
    console.error('jobStatus error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Database error occurred.',
      error: error.message,
    });
  }
};

module.exports = { jobStatus };

const DB = require('../../../config/db');

const getResumeSettingThreshold = async (req, res) => {
  try {
    const { recruiter_id } = req.query; // Get recruiterId from request params

    /* ======================================
       AUTH / BASIC VALIDATION
    ====================================== */
    if (!recruiter_id || isNaN(recruiter_id)) {
      return res.status(400).json({
        status: 400,
        code: 'INVALID_RECRUITER_ID',
        message: 'Invalid or missing recruiterId'
      });
    }

    /* ======================================
       DB FETCH
    ====================================== */
    const [rows] = await DB.execute(
      `
      SELECT recruiter_id, ats_score_threshold, ai_score_threshold, created_at, updated_at
      FROM recruiter_settings
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        status: 404,
        code: 'NOT_FOUND',
        message: 'Recruiter settings not found'
      });
    }

    const settings = rows[0]; // Since we expect only one row per recruiter_id
    return res.status(200).json({
      status: 200,
      code: 'SUCCESS',
      message: 'Recruiter settings retrieved successfully',
      data: settings
    });

  } catch (error) {
    console.error('Database error:', error);

    return res.status(500).json({
      status: 500,
      code: 'DB_ERROR',
      message: 'Database error occurred while retrieving settings',
      error: error.message
    });
  }
};

module.exports = { getResumeSettingThreshold };

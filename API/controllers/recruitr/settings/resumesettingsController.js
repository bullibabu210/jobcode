const DB = require('../../../config/db');

const resumeSetting_threshold = async (req, res) => {
  try {
    const { recruiterId, atsScore, aiScore } = req.body;

    /* ======================================
       AUTH / BASIC VALIDATION
    ====================================== */
    if (!recruiterId || isNaN(recruiterId)) {
      return res.status(400).json({
        status: 400,
        code: 'INVALID_RECRUITER_ID',
        message: 'Invalid or missing recruiterId'
      });
    }

    /* ======================================
       SAFE NUMERIC PARSING
    ====================================== */
    const parsedATS = Number(atsScore);
    const parsedAI = Number(aiScore);

    const safeATS = isNaN(parsedATS)
      ? 40
      : Math.min(Math.max(parsedATS, 0), 100);

    const safeAI = isNaN(parsedAI)
      ? 0.25
      : Math.min(Math.max(parsedAI, 0.1), 0.6);

    // Optional strict validation (uncomment if needed)
    /*
    if (safeATS < 0 || safeATS > 100 || safeAI < 0.1 || safeAI > 0.6) {
      return res.status(400).json({
        status: 400,
        code: 'INVALID_INPUT',
        message: 'ATS or AI threshold values out of allowed range'
      });
    }
    */

    /* ======================================
       DB INSERT / UPDATE
    ====================================== */
    await DB.execute(
      `
      INSERT INTO recruiter_settings
        (recruiter_id, ats_score_threshold, ai_score_threshold)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE
        ats_score_threshold = VALUES(ats_score_threshold),
        ai_score_threshold = VALUES(ai_score_threshold),
        updated_at = NOW()
      `,
      [recruiterId, safeATS, safeAI]
    );

    return res.status(200).json({
      status: 200,
      code: 'SUCCESS',
      message: 'ATS & AI threshold settings updated successfully',
      data: {
        recruiterId,
        ats_score_threshold: safeATS,
        ai_score_threshold: safeAI
      }
    });

  } catch (error) {
    console.error('Database error:', error);

    return res.status(500).json({
      status: 500,
      code: 'DB_ERROR',
      message: 'Database error occurred while saving settings',
      error: error.message
    });
  }
};

module.exports = { resumeSetting_threshold };

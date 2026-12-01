const DB = require('../../config/db');

const verifyRecruiterPlan = async (req, res) => {
  try {
    const { recruiter_id } = req.query;

    if (!recruiter_id) {
      return res.status(400).json({
        success: false,
        message: 'recruiter_id is required'
      });
    }

    const [[plan]] = await DB.query(
      `SELECT rp.id
       FROM recruiter_plans rp
       WHERE rp.recruit_id = ?
         AND rp.is_active = 1
         AND rp.end_date >= CURDATE()
       LIMIT 1`,
      [recruiter_id]
    );

    // ❌ No plan purchased
    if (!plan) {
      return res.status(403).json({
        success: false,
        code: 'NO_PLAN',
        message: 'Recruiter has not purchased any plan'
      });
    }

    // ✅ Plan exists
    return res.json({
      success: true,
      message: 'Recruiter has an active plan'
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = { verifyRecruiterPlan };

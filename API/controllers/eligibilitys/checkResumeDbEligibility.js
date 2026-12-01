// controllers/recruiter/checkResumeDbEligibility.js

const DB = require('../../config/db');

const checkResumeDbEligibility = async (req, res) => {
  try {
    const recruit_id = req.user?.id;

    if (!recruit_id) {
      return res.status(400).json({ success: false });
    }

    const [[plan]] = await DB.query(
      `SELECT p.resume_access, p.plan_name
       FROM recruiter_plans rp
       JOIN plans p ON p.plan_id = rp.plan_id
       WHERE rp.recruit_id = ?
         AND rp.is_active = 1
         AND rp.end_date >= CURDATE()
       LIMIT 1`,
      [recruit_id]
    );

    if (!plan) {
      return res.status(200).json({
        success: false,
        code: 'NO_PLAN'
      });
    }

    if (plan.resume_access !== 1) {
      return res.status(200).json({
        success: false,
        code: 'NO_RESUME_ACCESS'
      });
    }

    return res.status(200).json({
      success: true
    });

  } catch (err) {
    return res.status(500).json({ success: false });
  }
};

module.exports = { checkResumeDbEligibility };

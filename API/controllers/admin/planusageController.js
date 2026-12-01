const DB = require('../../config/db');

const getPlanUsage = async (req, res) => {
  try {
    const recruit_id = req.user?.id;

    if (!recruit_id) {
      return res.status(401).json({
        status: 401,
        message: 'Unauthorized'
      });
    }

    // 🔹 Active plan
    const [[plan]] = await DB.execute(
      `
      SELECT rp.plan_id
      FROM recruiter_plans rp
      WHERE rp.recruit_id = ?
        AND rp.is_active = 1
        AND rp.end_date >= CURDATE()
      LIMIT 1
      `,
      [recruit_id]
    );

    if (!plan) {
      return res.status(200).json({
        status: 200,
        success: true,
        data: { has_active_plan: false }
      });
    }

    // 🔹 Usage
    const [[usage]] = await DB.execute(
      `
      SELECT
        resume_views_used,
        resume_downloads_used,
        job_posts_used,
        ai_matches_used
      FROM recruiter_plan_usage
      WHERE recruit_id = ? AND plan_id = ?
      `,
      [recruit_id, plan.plan_id]
    );

    return res.status(200).json({
      status: 200,
      success: true,
      data: {
        has_active_plan: true,
        plan_id: plan.plan_id,
        usage: usage || {
          resume_views_used: 0,
          resume_downloads_used: 0,
          job_posts_used: 0,
          ai_matches_used: 0
        }
      }
    });

  } catch (error) {
    console.error('Plan usage error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Failed to fetch plan usage',
      error: error.message
    });
  }
};

module.exports = { getPlanUsage };

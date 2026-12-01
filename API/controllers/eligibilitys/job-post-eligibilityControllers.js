const DB = require('../../config/db');

const checkJobPostEligibility = async (req, res) => {
  try {
    const { recruiter_id } = req.query;

    if (!recruiter_id) {
      return res.status(400).json({
        success: false,
        message: "recruiter_id is required"
      });
    }

    // 1️⃣ Get active plan
    const [[plan]] = await DB.query(
      `SELECT 
         rp.start_date,
         rp.end_date,
         p.job_post_limit,
         p.plan_name
       FROM recruiter_plans rp
       JOIN plans p ON p.plan_id = rp.plan_id
       WHERE rp.recruit_id = ?
         AND rp.is_active = 1
         AND rp.end_date >= CURDATE()
       LIMIT 1`,
      [recruiter_id]
    );

    // ❌ No plan
    if (!plan) {
      return res.status(200).json({
        success: false,
        code: 'NO_PLAN',
        message: 'No active plan. Please buy a plan.'
      });
    }

    // 2️⃣ Count jobs used in plan period
    const [[usage]] = await DB.query(
      `SELECT COUNT(*) AS used_jobs
       FROM post_job
       WHERE recruiter_id = ?
         AND created_at BETWEEN ? AND ?`,
      [recruiter_id, plan.start_date, plan.end_date]
    );

    const usedJobs = usage.used_jobs || 0;
    const remaining = plan.job_post_limit - usedJobs;

    // ❌ Limit reached
    if (remaining <= 0) {
      return res.status(200).json({
        success: false,
        code: 'LIMIT_REACHED',
        message: 'Job posting limit reached',
        plan_name: plan.plan_name,
        used_jobs: usedJobs,
        total_jobs: plan.job_post_limit
      });
    }

    // ✅ Eligible
    return res.status(200).json({
      success: true,
      message: 'Eligible to post job',
      remaining_jobs: remaining,
      used_jobs: usedJobs,
      total_jobs: plan.job_post_limit
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = { checkJobPostEligibility };

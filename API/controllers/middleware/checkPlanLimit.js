const DB = require('../config/db');

const checkPlanLimit = (action) => {
  return async (req, res, next) => {
    try {
      const recruit_id = req.user?.id;

      if (!recruit_id) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const [[plan]] = await DB.execute(
        `
        SELECT 
          p.plan_id,
          p.resume_views,
          p.resume_download_limit,
          p.job_post_limit,
          p.ai_match_limit
        FROM recruiter_plans rp
        JOIN plans p ON p.plan_id = rp.plan_id
        WHERE rp.recruit_id = ?
          AND rp.is_active = 1
          AND rp.end_date >= CURDATE()
        LIMIT 1
        `,
        [recruit_id]
      );

      if (!plan) {
        return res.status(403).json({
          message: 'No active plan. Please buy a plan.'
        });
      }

      const [[usage]] = await DB.execute(
        `
        SELECT *
        FROM recruiter_plan_usage
        WHERE recruit_id = ? AND plan_id = ?
        `,
        [recruit_id, plan.plan_id]
      );

      const used = usage || {};

      const limits = {
        resume_view: plan.resume_views,
        resume_download: plan.resume_download_limit,
        job_post: plan.job_post_limit,
        ai_match: plan.ai_match_limit
      };

      const usedMap = {
        resume_view: used.resume_views_used || 0,
        resume_download: used.resume_downloads_used || 0,
        job_post: used.job_posts_used || 0,
        ai_match: used.ai_matches_used || 0
      };

      const limitValue = limits[action];

      // 🔥 UNLIMITED LOGIC
      if (limitValue === -1) {
        req.activePlanId = plan.plan_id;
        return next(); // skip limit check
      }

      if (usedMap[action] >= limitValue) {
        return res.status(403).json({
          message: `${action.replace('_', ' ')} limit reached.`
        });
      }

      req.activePlanId = plan.plan_id;
      next();

    } catch (error) {
      console.error('Plan limit check error:', error);
      res.status(500).json({ message: 'Plan validation failed' });
    }
  };
};

module.exports = { checkPlanLimit };

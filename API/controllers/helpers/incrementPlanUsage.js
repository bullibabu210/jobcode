const DB = require('../config/db');

const incrementPlanUsage = async (recruit_id, plan_id, action) => {
  const columnMap = {
    resume_view: 'resume_views_used',
    resume_download: 'resume_downloads_used',
    job_post: 'job_posts_used',
    ai_match: 'ai_matches_used'
  };

  const column = columnMap[action];
  if (!column) return;

  await DB.execute(
    `
    INSERT INTO recruiter_plan_usage
      (recruit_id, plan_id, ${column})
    VALUES (?, ?, 1)
    ON DUPLICATE KEY UPDATE ${column} = ${column} + 1
    `,
    [recruit_id, plan_id]
  );
};

module.exports = { incrementPlanUsage };

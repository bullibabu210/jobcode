const DB = require('../../config/db');

const getRecruiterPlanUsage = async (req, res) => {
  try {
    const recruiter_id = req.user.id;

    // 1️⃣ Get active plan
    const [[plan]] = await DB.query(
      `SELECT rp.start_date, rp.end_date,
              p.job_limit,
              p.view_limit,
              p.download_limit,
              p.shortlist_limit,
              p.ai_match_limit
       FROM recruiter_plans rp
       JOIN plans p ON rp.plan_id = p.id
       WHERE rp.recruit_id = ?
       AND rp.is_active = 1
       LIMIT 1`,
      [recruiter_id]
    );

    if (!plan) {
      return res.status(404).json({
        message: 'No active plan found'
      });
    }

    const { start_date, end_date } = plan;

    // 2️⃣ Jobs Posted
    const [[jobs]] = await DB.query(
      `SELECT COUNT(*) AS jobs_posted
       FROM post_job
       WHERE recruiter_id = ?
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    // 3️⃣ Resume Views
    const [[views]] = await DB.query(
      `SELECT COALESCE(SUM(download_count),0) AS resume_views
       FROM resume_activity
       WHERE recruiter_id = ?
       AND action = 'view'
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    // 4️⃣ Resume Downloads
    const [[downloads]] = await DB.query(
      `SELECT COALESCE(SUM(download_count),0) AS resume_downloads
       FROM resume_activity
       WHERE recruiter_id = ?
       AND action = 'download'
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    // 5️⃣ Shortlisted Candidates
    const [[shortlist]] = await DB.query(
      `SELECT COUNT(*) AS shortlisted_count
       FROM shortlisted_candidates
       WHERE recruiter_id = ?
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    // 6️⃣ AI Match Usage (example table ai_match_logs)
    const [[aiMatch]] = await DB.query(
      `SELECT COUNT(*) AS ai_match_used
       FROM ai_match_logs
       WHERE recruiter_id = ?
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    // 7️⃣ Calculate Remaining
    res.json({
      plan_period: {
        start_date,
        end_date
      },

      usage: {
        jobs_posted: jobs.jobs_posted,
        resume_views: views.resume_views,
        resume_downloads: downloads.resume_downloads,
        shortlisted_count: shortlist.shortlisted_count,
        ai_match_used: aiMatch.ai_match_used
      },

      limits: {
        job_limit: plan.job_limit,
        view_limit: plan.view_limit,
        download_limit: plan.download_limit,
        shortlist_limit: plan.shortlist_limit,
        ai_match_limit: plan.ai_match_limit
      },

      remaining: {
        jobs_remaining: plan.job_limit - jobs.jobs_posted,
        views_remaining: plan.view_limit - views.resume_views,
        downloads_remaining: plan.download_limit - downloads.resume_downloads,
        shortlist_remaining: plan.shortlist_limit - shortlist.shortlisted_count,
        ai_match_remaining: plan.ai_match_limit - aiMatch.ai_match_used
      }
    });

  } catch (err) {
    console.error('Recruiter Plan Usage Error:', err);
    res.status(500).json({
      message: 'Server error'
    });
  }
};

module.exports = { getRecruiterPlanUsage };

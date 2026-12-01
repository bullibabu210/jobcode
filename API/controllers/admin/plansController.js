const DB = require('../../config/db');

const plansPrice = async (req, res) => {
  try {
    const { plan_id } = req.params;

    const {
      plan_name,
      plan_title,
      plan_type,
      price,
      duration_days,
      description,
      tagline,

      job_post_limit,
      recruiter_limit,
      resume_views,
      resume_download_limit,
      shortlist_limit,

      ai_match_enabled,
      ai_match_type,
      ai_match_limit,

      is_popular,
      features,
      ai_features
    } = req.body;

    /* =========================================================
       VALIDATION
    ========================================================= */

    if (!plan_id) {
      return res.status(400).json({
        success: false,
        message: "Plan ID is required"
      });
    }

    const [existing] = await DB.execute(
      `SELECT * FROM plans WHERE plan_id = ?`,
      [plan_id]
    );

    if (!existing.length) {
      return res.status(404).json({
        success: false,
        message: "Plan not found"
      });
    }

    const old = existing[0];

    /* =========================================================
       AI LOGIC
    ========================================================= */

    const aiLimit = Number(
      ai_match_limit ?? old.ai_match_limit ?? 0
    );

    const aiEnabled =
      typeof ai_match_enabled !== "undefined"
        ? (ai_match_enabled ? 1 : 0)
        : (aiLimit > 0 ? 1 : 0);

    /* =========================================================
       UPDATE QUERY
    ========================================================= */

    await DB.execute(
      `
      UPDATE plans SET
        plan_name = ?,
        plan_title = ?,
        plan_type = ?,
        price = ?,
        duration_days = ?,
        description = ?,
        tagline = ?,

        job_post_limit = ?,
        recruiter_limit = ?,
        resume_views = ?,
        resume_download_limit = ?,
        shortlist_limit = ?,

        ai_match_enabled = ?,
        ai_match_type = ?,
        ai_match_limit = ?,

        is_popular = ?,
        features = ?,
        ai_features = ?

      WHERE plan_id = ?
      `,
      [
        plan_name ?? old.plan_name,
        plan_title ?? old.plan_title,
        plan_type ?? old.plan_type,
        price ?? old.price,
        duration_days ?? old.duration_days,
        description ?? old.description,
        tagline ?? old.tagline,

        job_post_limit ?? old.job_post_limit,
        recruiter_limit ?? old.recruiter_limit,
        resume_views ?? old.resume_views,
        resume_download_limit ?? old.resume_download_limit,
        shortlist_limit ?? old.shortlist_limit,

        aiEnabled,
        ai_match_type ?? old.ai_match_type,
        aiLimit,

        is_popular !== undefined ? (is_popular ? 1 : 0) : old.is_popular,

        features ? JSON.stringify(features) : old.features,
        ai_features ? JSON.stringify(ai_features) : old.ai_features,

        plan_id
      ]
    );

    return res.status(200).json({
      success: true,
      message: "Plan updated successfully"
    });

  } catch (error) {
    console.error("Update error:", error);

    return res.status(500).json({
      success: false,
      message: "Database error",
      error: error.message
    });
  }
};

module.exports = { plansPrice };

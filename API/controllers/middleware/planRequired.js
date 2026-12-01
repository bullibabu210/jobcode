const DB = require('../../config/db');

const planRequired = async (req, res, next) => {
  try {

    const { com_id } = req.user;

    if (!com_id) {
      return res.status(400).json({
        status: 400,
        message: "Company ID missing"
      });
    }

    const [rows] = await DB.execute(
      `
      SELECT 
        cp.plan_id,
        cp.start_date,
        cp.end_date,
        p.plan_name,
        p.recruiter_limit,
        p.job_post_limit,
        p.resume_views,
        p.shortlist_limit,
        p.ai_match_limit
      FROM company_plans cp
      JOIN plans p ON cp.plan_id = p.plan_id
      WHERE cp.com_id = ?
        AND cp.is_active = 1
        AND cp.end_date >= CURDATE()
      LIMIT 1
      `,
      [com_id]
    );

    if (!rows.length) {
      return res.status(403).json({
        status: 403,
        message: "No active company plan found"
      });
    }

    req.companyPlan = rows[0];

    //console.log("Active Plan Loaded:", req.companyPlan);

    next();

  } catch (error) {
    console.error("Plan Check Error:", error);
    return res.status(500).json({
      status: 500,
      message: "Plan validation failed"
    });
  }
};

module.exports = planRequired;
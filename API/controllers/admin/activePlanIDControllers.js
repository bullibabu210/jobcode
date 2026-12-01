const DB = require('../../config/db');

const GetActivePlanId = async (req, res) => {
  try {

    const { com_id } = req.user;

    if (!com_id) {
      return res.status(400).json({
        status: 400,
        message: "Invalid token. Company ID missing."
      });
    }

    const [[plan]] = await DB.execute(
      `
      SELECT p.plan_id, p.plan_name, p.recruiter_limit,
             cp.start_date, cp.end_date
      FROM company_plans cp
      JOIN plans p ON cp.plan_id = p.plan_id
      WHERE cp.com_id = ?
        AND cp.is_active = 1
        AND cp.end_date >= CURDATE()
      ORDER BY cp.end_date DESC
      LIMIT 1
      `,
      [com_id]
    );

    /* ===============================
       NO ACTIVE PLAN
    =============================== */
    if (!plan) {
      return res.status(200).json({
        status: 200,
        active: false,
        plan_id: null,
        message: "No active company plan found"
      });
    }

    /* ===============================
       ACTIVE PLAN FOUND
    =============================== */
    return res.status(200).json({
      status: 200,
      active: true,
      plan_id: plan.plan_id,
      plan_name: plan.plan_name,
      recruiter_limit: plan.recruiter_limit,
      start_date: plan.start_date,
      end_date: plan.end_date,
      message: "Active company plan fetched successfully"
    });

  } catch (error) {
    console.error("GetActivePlanId error:", error);
    return res.status(500).json({
      status: 500,
      message: "Server error"
    });
  }
};

module.exports = { GetActivePlanId };
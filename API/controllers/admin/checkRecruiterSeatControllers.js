const DB = require('../../config/db');

const checkRecruiterSeat = async (req, res) => {
  try {

    const { com_id } = req.user;

    /* ===============================
       🔍 Get Active Company Plan
    =============================== */
    const [planRows] = await DB.execute(
      `
      SELECT 
        cp.plan_id,
        p.plan_name,
        p.recruiter_limit
      FROM company_plans cp
      JOIN plans p ON cp.plan_id = p.plan_id
      WHERE cp.com_id = ?
        AND cp.is_active = 1
        AND cp.end_date >= CURDATE()
      LIMIT 1
      `,
      [com_id]
    );

    if (!planRows.length) {
      return res.status(403).json({
        success: false,
        code: "NO_PLAN",
        message: "No active plan found"
      });
    }

    const plan = planRows[0];

    /* ===============================
       🔢 Count Used Seats
    =============================== */
    const [countRows] = await DB.execute(
      `
      SELECT COUNT(*) AS total
      FROM recruit_login
      WHERE com_id = ?
        AND role_id IN (1,2)
      `,
      [com_id]
    );

    const usedSeats = Number(countRows[0].total);
    const limitSeats = Number(plan.recruiter_limit);

    /* ===============================
       🚫 Limit Reached
    =============================== */
    if (usedSeats >= limitSeats) {
      return res.status(403).json({
        status: 403,
        success: false,
        code: "LIMIT_REACHED",
        plan_name: plan.plan_name,
        usage: {
          used: usedSeats,
          limit: limitSeats
        },
        action: "BUY_CREDITS"
      });
    }

    /* ===============================
       ✅ Eligible
    =============================== */
    return res.status(200).json({
      success: true
    });

  } catch (error) {
    console.error("Seat Check Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = { checkRecruiterSeat };
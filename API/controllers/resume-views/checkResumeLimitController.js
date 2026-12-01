const DB = require('../../config/db');

const checkResumeLimit = async (com_id, recruiter_id, action) => {
  try {
    // 1️⃣ Get active plan
    const [[plan]] = await DB.query(`
      SELECT 
        cp.id AS plan_row_id,
        cp.start_date,
        cp.end_date,
        p.resume_views AS resume_view_limit,
        p.resume_download_limit
      FROM company_plans cp
      JOIN plans p ON p.plan_id = cp.plan_id
      WHERE cp.com_id = ?
        AND cp.is_active = 1
        AND cp.end_date >= CURDATE()
      ORDER BY cp.id DESC
      LIMIT 1
    `, [com_id]);

    if (!plan) {
      return { allowed: false, reason: 'NO_ACTIVE_PLAN' };
    }

    // 2️⃣ Get credits (🔥 NEW)
    const [[creditRow]] = await DB.query(`
      SELECT credit_balance 
      FROM company_credits
      WHERE com_id = ?
      LIMIT 1
    `, [com_id]);

    const credits = creditRow?.credit_balance || 0;

    // 3️⃣ Decide limit
    const limit =
      action === 'view'
        ? plan.resume_view_limit
        : plan.resume_download_limit;

    // 🔓 Unlimited
    if (limit === null || limit === -1) {
      return { allowed: true, usedCredit: false };
    }

    // 4️⃣ Count usage (plan duration based)
    const [[{ count }]] = await DB.query(`
      SELECT COUNT(*) AS count
      FROM resume_activity
      WHERE com_id = ?
        AND action = ?
        AND created_at BETWEEN ? AND ?
    `, [com_id, action, plan.start_date, plan.end_date]);

    // 5️⃣ Within plan limit
    if (count < limit) {
      return { allowed: true, usedCredit: false };
    }

    // 6️⃣ 🔥 CREDIT FALLBACK
    if (credits > 0) {
      return { allowed: true, usedCredit: true };
    }

    // 7️⃣ Block
    return { allowed: false, reason: 'LIMIT_AND_CREDITS_EXCEEDED' };

  } catch (error) {
    console.error("Limit Check Error:", error);
    return { allowed: false, reason: 'ERROR' };
  }
};

module.exports = checkResumeLimit;
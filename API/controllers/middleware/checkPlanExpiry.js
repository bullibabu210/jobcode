const DB = require("../../config/db");

const checkPlanExpiry = async (req, res, next) => {
  try {
    const recruiterId = req.user.id;

    const [[plan]] = await DB.execute(
      `
      SELECT rp.end_date
      FROM recruiter_plans rp
      WHERE rp.recruit_id = ?
      `,
      [recruiterId]
    );

    if (!plan) {
      return res.status(403).json({
        message: "No active subscription found"
      });
    }

    const today = new Date();
    const endDate = new Date(plan.end_date);

    if (today > endDate) {
      return res.status(403).json({
        message: "Your subscription has expired. Please renew."
      });
    }

    next();

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = checkPlanExpiry;

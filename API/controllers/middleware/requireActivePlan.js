const DB = require("../../config/db");

const requireActivePlan = async (req, res, next) => {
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
      message: "Active subscription required."
    }); 
  }

  const today = new Date();
  const endDate = new Date(plan.end_date);

  if (today > endDate) {
    return res.status(403).json({
      message: "Your subscription has expired. Please renew to use credits."
    });
  }

  next();
};

module.exports = requireActivePlan;

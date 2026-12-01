
const DB = require('../config/db');

const FREE_TRIAL_PLAN_ID = 14;

const activateCompanyTrial = async (comId) => {
  if (!comId) {
    throw new Error('Company ID is required');
  }

  // Confirm the Free Trial plan exists and is configured for 14 days
  const [[plan]] = await DB.execute(
    `SELECT plan_id, duration_days
     FROM plans
     WHERE plan_id = ?
       AND plan_name = 'Free Trial'
     LIMIT 1`,
    [FREE_TRIAL_PLAN_ID]
  );

  if (!plan) {
    throw new Error('Free Trial plan not found');
  }

  // Check whether this company already received a trial
  const [grants] = await DB.execute(
    `SELECT id
     FROM company_trial_grants
     WHERE com_id = ?
     LIMIT 1`,
    [comId]
  );

  if (grants.length > 0) {
    return {
      success: false,
      message: 'Company has already received its free trial'
    };
  }

  // Prevent trial activation if another company plan is active
  const [activePlans] = await DB.execute(
    `SELECT id
     FROM company_plans
     WHERE com_id = ?
       AND is_active = 1
       AND start_date <= CURDATE()
       AND end_date >= CURDATE()
     LIMIT 1`,
    [comId]
  );

  if (activePlans.length > 0) {
    return {
      success: false,
      message: 'Company already has an active plan'
    };
  }

  // Record the one-time grant first
  await DB.execute(
    `INSERT INTO company_trial_grants (com_id)
     VALUES (?)`,
    [comId]
  );

  try {
    await DB.execute(
      `INSERT INTO company_plans
       (com_id, plan_id, start_date, end_date, is_active)
       VALUES (
         ?, ?, CURDATE(),
         DATE_ADD(CURDATE(), INTERVAL ? DAY), 1
       )`,
      [comId, FREE_TRIAL_PLAN_ID, Number(plan.duration_days)]
    );
  } catch (error) {
    // Release the grant if subscription creation fails
    await DB.execute(
      `DELETE FROM company_trial_grants WHERE com_id = ?`,
      [comId]
    );
    throw error;
  }

  return {
    success: true,
    message: '14-day Free Trial activated successfully',
    plan_id: FREE_TRIAL_PLAN_ID,
    duration_days: Number(plan.duration_days)
  };
};

module.exports = { activateCompanyTrial };

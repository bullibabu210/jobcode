
const DB = require('../../config/db');

const GST_PERCENT = 18;
const FREE_TRIAL_PLAN_ID = 14;

const getPricingPlanById = async (req, res) => {
  try {
    const { plan_id } = req.query;
    const com_id = req.user?.com_id;
    const recruiter_id = req.user?.recruit_id;

    if (!plan_id || !Number.isInteger(Number(plan_id))) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: 'A valid plan_id is required'
      });
    }

    if (!com_id || !recruiter_id) {
      return res.status(401).json({
        status: 401,
        success: false,
        message: 'Unauthorized'
      });
    }

    // Only the company admin can access Free Trial eligibility.
    const [[account]] = await DB.execute(
      `
      SELECT recruit_id, com_id, role_id, is_verified
      FROM recruit_login
      WHERE recruit_id = ?
        AND com_id = ?
      LIMIT 1
      `,
      [recruiter_id, com_id]
    );

    if (!account) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: 'Recruiter account not found'
      });
    }

    // Check the company's currently active plan.
    const [activePlans] = await DB.execute(
      `
      SELECT
        cp.id,
        cp.plan_id,
        cp.start_date,
        cp.end_date,
        p.plan_name
      FROM company_plans cp
      INNER JOIN plans p ON p.plan_id = cp.plan_id
      WHERE cp.com_id = ?
        AND cp.is_active = 1
        AND cp.start_date <= CURDATE()
        AND cp.end_date >= CURDATE()
      ORDER BY cp.start_date DESC, cp.id DESC
      LIMIT 1
      `,
      [com_id]
    );

    const activePlan = activePlans[0] || null;
    const hasActivePlan = Boolean(activePlan);

    // Fetch the requested plan.
    const [plans] = await DB.execute(
      `
      SELECT
        plan_id,
        plan_name,
        plan_type,
        price,
        offer_price,
        offer_start,
        offer_end,
        duration_days,
        created_at,
        resume_views,
        resume_download_limit,
        shortlist_limit,
        job_post_limit,
        ai_match_enabled,
        ai_match_limit,
        ai_match_type,
        recruiter_limit
      FROM plans
      WHERE plan_id = ?
      LIMIT 1
      `,
      [Number(plan_id)]
    );

    if (!plans.length) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: 'Pricing plan not found'
      });
    }

    const plan = plans[0];

    // Apply an offer only when its date range is valid.
    const today = new Date().toISOString().slice(0, 10);
    const offerStart = plan.offer_start
      ? String(plan.offer_start).slice(0, 10)
      : null;
    const offerEnd = plan.offer_end
      ? String(plan.offer_end).slice(0, 10)
      : null;

    const offerApplied =
      offerStart !== null &&
      offerEnd !== null &&
      today >= offerStart &&
      today <= offerEnd &&
      plan.offer_price !== null &&
      Number(plan.offer_price) >= 0;

    const price = Number(plan.price || 0);
    const offerPrice = offerApplied
      ? Number(plan.offer_price)
      : 0;

    const baseAmount = offerApplied ? offerPrice : price;

    // Do not add GST to a free plan.
    const gstAmount =
      baseAmount > 0
        ? Number(((baseAmount * GST_PERCENT) / 100).toFixed(2))
        : 0;

    const finalPayable = Number(
      (baseAmount + gstAmount).toFixed(2)
    );

    // Check whether the company has already received a trial.
    // This assumes company_trial_grants has a com_id column.
    let trialAlreadyGranted = false;

    if (Number(plan.plan_id) === FREE_TRIAL_PLAN_ID) {
      const [trialGrants] = await DB.execute(
        `
        SELECT com_id
        FROM company_trial_grants
        WHERE com_id = ?
        LIMIT 1
        `,
        [com_id]
      );

      trialAlreadyGranted = trialGrants.length > 0;
    }

    const isFreeTrial =
      Number(plan.plan_id) === FREE_TRIAL_PLAN_ID;

    const canActivateFreeTrial =
      isFreeTrial &&
      Number(account.role_id) === 1 &&
      Number(account.is_verified) === 1 &&
      !hasActivePlan &&
      !trialAlreadyGranted;

    return res.status(200).json({
      status: 200,
      success: true,
      message: 'Pricing plan fetched successfully',
      data: {
        com_id,

        plan_id: plan.plan_id,
        plan_name: plan.plan_name,
        plan_type: plan.plan_type,
        duration_days: plan.duration_days,
        created_at: plan.created_at,

        resume_views: plan.resume_views,
        resume_download_limit: plan.resume_download_limit,
        shortlist_limit: plan.shortlist_limit,
        job_post_limit: plan.job_post_limit,
        ai_match_enabled: plan.ai_match_enabled,
        ai_match_limit: plan.ai_match_limit,
        ai_match_type: plan.ai_match_type,
        recruiter_limit: plan.recruiter_limit,

        price,
        offer_price: offerPrice,
        offer_start: plan.offer_start,
        offer_end: plan.offer_end,
        offer_applied: offerApplied,

        base_amount: baseAmount,
        gst_percent: GST_PERCENT,
        gst_amount: gstAmount,
        final_payable: finalPayable,

        has_active_plan: hasActivePlan,
        active_plan: activePlan,
        active_plan_expiry: activePlan?.end_date || null,

        is_free_trial: isFreeTrial,
        trial_already_granted: trialAlreadyGranted,
        can_activate_free_trial: canActivateFreeTrial,

        actions: {
          activate_free_trial: canActivateFreeTrial,
          upgrade_plan: hasActivePlan && !isFreeTrial,
          buy_new_plan: !hasActivePlan && !isFreeTrial
        }
      }
    });

  } catch (error) {
    console.error('Get pricing plan error:', error);

    return res.status(500).json({
      status: 500,
      success: false,
      message: 'Database error occurred',
      error: process.env.NODE_ENV === 'development'
        ? error.message
        : undefined
    });
  }
};

module.exports = { getPricingPlanById };

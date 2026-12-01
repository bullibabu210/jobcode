const DB = require('../../config/db');

const getPricingPlans = async (req, res) => {
  try {
    const [plans] = await DB.execute(`
      SELECT
        plan_id,
        plan_name,
        plan_title,
        plan_type,
        price,

        -- ✅ FINAL PRICE (SAFE)
        CASE
          WHEN offer_price IS NOT NULL
           AND offer_price > 0
           AND offer_start IS NOT NULL
           AND offer_end IS NOT NULL
           AND CURDATE() BETWEEN offer_start AND offer_end
          THEN offer_price
          ELSE price
        END AS final_price,

        -- optional fields (safe if exist)
        offer_price,
        offer_start,
        offer_end,

        duration_days,

        recruiter_limit,
        resume_views,
        resume_download_limit,
        shortlist_limit,
        job_post_limit,

        ai_match_enabled,
        ai_match_type,
        ai_match_limit,

        is_popular,
        description,
        tagline,

        features,
        ai_features

      FROM plans
     
    `);

    if (!plans.length) {
      return res.status(404).json({
        status: 404,
        message: 'No pricing plans found'
      });
    }

    /* =========================================================
       FORMAT RESPONSE (UI FRIENDLY 🔥)
    ========================================================= */

    const formattedPlans = plans.map(plan => ({
      ...plan,

      // ✅ Unlimited handling
      job_post_limit: plan.job_post_limit === -1 ? 'Unlimited' : plan.job_post_limit,
      resume_views: plan.resume_views === -1 ? 'Unlimited' : plan.resume_views,
      shortlist_limit: plan.shortlist_limit === -1 ? 'Unlimited' : plan.shortlist_limit,

      // ✅ JSON parse (important)
      features: typeof plan.features === 'string'
        ? JSON.parse(plan.features)
        : plan.features,

      ai_features: typeof plan.ai_features === 'string'
        ? JSON.parse(plan.ai_features)
        : plan.ai_features
    }));

    return res.status(200).json({
      status: 200,
      message: 'Pricing plans fetched successfully',
      data: formattedPlans
    });

  } catch (error) {
    console.error('Database error:', error);

    return res.status(500).json({
      status: 500,
      message: 'Database error occurred while fetching pricing plans',
      error: error.message
    });
  }
};

module.exports = { getPricingPlans };
const DB = require('../../config/db');

const getMyAccount = async (req, res) => {
  try {

    const recruiter_id = req.user?.recruit_id;
    const com_id = req.user?.com_id;

    if (!recruiter_id) {
      return res.status(402).json({
        status: 402,
        message: 'Unauthorized'
      });
    }


    const [[recruiter]] = await DB.execute(
`
SELECT com_id
FROM recruit_login
WHERE recruit_id = ?
`,
[recruiter_id]
);

console.log("Recruiter ID:", recruiter_id);
console.log("Company ID:", com_id);

    /* ===============================
       1️⃣ ACTIVE PLAN
    =============================== */

const [[plan]] = await DB.execute(
`
SELECT
    p.plan_id,
    p.plan_name,
    p.plan_type,
    cp.start_date,
    cp.end_date,
    GREATEST(
      DATEDIFF(cp.end_date, CURDATE()),
      0
    ) AS remaining_days,

    p.resume_views,
    p.resume_download_limit,
    p.job_post_limit,
    p.ai_match_limit,
    p.shortlist_limit

FROM company_plans cp
INNER JOIN plans p
ON p.plan_id = cp.plan_id

WHERE cp.com_id = ?
ORDER BY cp.end_date DESC
LIMIT 1
`,
[com_id]
);


if (!plan) {

  return res.status(200).json({
    status: 200,
    success: true,
    has_active_plan: false,
    statusText: "No Plan",

    data: {
      plan: {
        has_active_plan: false,
        status: "No Plan"
      },

      limits: {},
      used: {},
      remaining: {},

      wallet: {
        available_credits: 0,
        purchased_credits: 0,
        used_credits: 0
      },

      creditBreakdown: {},
      purchaseHistory: [],
      usageHistory: [],
      invoices: []
    }
  });

}

  const isPlanActive =plan && Number(plan.remaining_days) > 0;
  const planStatus =isPlanActive ? 'Active' : 'Expired';
  const start_date = plan?.start_date || null;
  const end_date = plan?.end_date || null;

    /* ===============================
       2️⃣ USAGE COUNTS (PLAN PERIOD)
    =============================== */

    const [[jobs]] = await DB.execute(
      `SELECT COUNT(*) AS count
       FROM post_job
       WHERE recruiter_id = ?
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    const [[views]] = await DB.execute(
      `SELECT COALESCE(SUM(download_count),0) AS count
       FROM resume_activity
       WHERE recruiter_id = ?
       AND action = 'view'
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    const [[downloads]] = await DB.execute(
      `SELECT COALESCE(SUM(download_count),0) AS count
       FROM resume_activity
       WHERE recruiter_id = ?
       AND action = 'download'
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    const [[aiMatches]] = await DB.execute(
      `SELECT COUNT(*) AS count
       FROM ai_match_logs
       WHERE recruiter_id = ?
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    const [[shortlist]] = await DB.execute(
      `SELECT COUNT(*) AS count
       FROM shortlisted_candidates
       WHERE recruiter_id = ?
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [recruiter_id, start_date, end_date]
    );

    /* ===============================
       3️⃣ SAFE VARIABLES
    =============================== */

    const jobsUsed = jobs?.count || 0;
    const viewsUsed = views?.count || 0;
    const downloadsUsed = downloads?.count || 0;
    const aiMatchUsed = aiMatches?.count || 0;
    const shortlistUsed = shortlist?.count || 0;

    const unlimited = (limit, used) =>
      limit === -1 ? 'Unlimited' : limit - used;

/* ===============================
   4️⃣ CREDIT WALLET
=============================== */

const [[wallet]] = await DB.execute(
`
SELECT
COALESCE(credit_balance,0) AS balance
FROM company_credits
WHERE com_id = ?
`,
[com_id]
);

const [[totalCredits]] = await DB.execute(
`
SELECT
COALESCE(SUM(points),0) AS total_added
FROM point_transactions
WHERE recruiter_id = ?
AND type='credit'
`,
[recruiter_id]
);

const [[usedCredits]] = await DB.execute(
`
SELECT
COALESCE(SUM(points),0) AS total_used
FROM point_transactions
WHERE recruiter_id = ?
AND type='debit'
`,
[recruiter_id]
);

    const [[planCreditUsed]] = await DB.execute(
      `SELECT COALESCE(ABS(SUM(points)),0) AS used_in_plan
       FROM wallet_transactions
       WHERE com_id = ?
       AND type = 'debit'
       AND created_at >= ?
       AND created_at < DATE_ADD(?, INTERVAL 1 DAY)`,
      [com_id, start_date, end_date]
    );

    const [purchaseHistory] = await DB.execute(
`
SELECT
id,
points,
reason,
created_at
FROM point_transactions
WHERE recruiter_id = ?
AND type='credit'
ORDER BY created_at DESC
`,
[recruiter_id]
);


const [usageHistory] = await DB.execute(
`
SELECT
id,
points,
reason,
created_at
FROM point_transactions
WHERE recruiter_id = ?
AND type='debit'
ORDER BY created_at DESC
`,
[recruiter_id]
);


/* ===============================
   COMPANY ID
=============================== */

const companyId = recruiter?.com_id;

console.log("Recruiter ID:", recruiter_id);
console.log("Company ID:", companyId);

/* ===============================
   INVOICES
=============================== */

const [invoices] = await DB.execute(
`
SELECT
    id,
    invoice_number,
    payment_id,
    base_amount,
    gst_amount,
    gst_percent,
    total_amount,
    invoice_date,
    created_at
FROM invoices
WHERE com_id = ?
ORDER BY created_at DESC
`,
[companyId]
);



const creditBreakdown = {

resume_view: {
usage: viewsUsed,
credit_per_action: 3,
total_credits: viewsUsed * 3
},

resume_download: {
usage: downloadsUsed,
credit_per_action: 5,
total_credits: downloadsUsed * 5
},

ai_matching: {
usage: aiMatchUsed,
credit_per_action: 10,
total_credits: aiMatchUsed * 10
},

auto_shortlist: {
usage: shortlistUsed,
credit_per_action: 5,
total_credits: shortlistUsed * 5
},

manual_shortlist: {
usage: 0,
credit_per_action: 2,
total_credits: 0
},

premium_unlock: {
usage: 0,
credit_per_action: 20,
total_credits: 0
}

};

    /* ===============================
       5️⃣ RESPONSE
    =============================== */

   res.status(200).json({
    status: 200,
    success: true,
    has_active_plan: isPlanActive,
    status: planStatus,

    data: {
   plan: {
  has_active_plan: isPlanActive,
  status: isPlanActive? 'Active': 'Expired',

  plan_id: plan.plan_id,
  plan_name: plan.plan_name,
  plan_type: plan.plan_type,
  start_date: plan.start_date,
  expiry_date: plan.end_date,
  remaining_days: isPlanActive
    ? plan.remaining_days
    : 0,
},

limits: {
    job_posts: plan.job_post_limit,
    resume_views: plan.resume_views,
    resume_downloads: plan.resume_download_limit,
    ai_matches: plan.ai_match_limit,
    shortlist_limit: plan.shortlist_limit
    },

used: {
    job_posts: jobsUsed,
    resume_views: viewsUsed,
    resume_downloads: downloadsUsed,
    ai_matches: aiMatchUsed,
    shortlisted: shortlistUsed

    },

remaining: {
    job_posts:unlimited(plan.job_post_limit, jobsUsed),
    resume_views:unlimited(plan.resume_views, viewsUsed),
    resume_downloads:unlimited(plan.resume_download_limit,downloadsUsed),
    ai_matches:unlimited(plan.ai_match_limit, aiMatchUsed),
    shortlisted:unlimited(plan.shortlist_limit, shortlistUsed)}

    },

wallet: {
    available_credits:wallet?.balance || 0,
    purchased_credits:totalCredits?.total_added || 0,
    used_credits:usedCredits?.total_used || 0

    },

    creditBreakdown,
    purchaseHistory,
    usageHistory,
    invoices

});

  } catch (error) {
    console.error('My Account API error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to fetch account details'
    });
  }
};

module.exports = { getMyAccount };

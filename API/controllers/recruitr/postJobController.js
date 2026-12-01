// const DB = require('../../config/db');

// const PostAjob = async (req, res) => {
//   try {
//     const recruiter_id = req.user.id;
//     const companyId = req.user?.com_id;

//   const JOB_POST_COST = 5;

//     const {
//       job_title, job_location, job_type, job_skill, job_category,
//       company, last_date, job_Qual, job_level,
//       job_expMin, job_expMax,
//       Salary_type, min_salary, max_salary,
//       job_des
//     } = req.body;

//     /* ===============================
//        1️⃣ VALIDATION
//     =============================== */
//     if (!job_title || !job_location || !job_type ||
//         !job_category || !company || !last_date || !job_Qual) {
//       return res.status(400).json({
//         message: 'Missing required fields'
//       });
//     }

//     /* ===============================
//        2️⃣ SANITIZE NUMERIC FIELDS
//     =============================== */

//     const formattedExpMin =
//       job_expMin && !isNaN(job_expMin) ? Number(job_expMin) : null;

//     const formattedExpMax =
//       job_expMax && !isNaN(job_expMax) ? Number(job_expMax) : null;

//     const formattedMinSalary =
//       min_salary && !isNaN(min_salary) ? Number(min_salary) : null;

//     const formattedMaxSalary =
//       max_salary && !isNaN(max_salary) ? Number(max_salary) : null;

//     if (formattedExpMin !== null &&
//         formattedExpMax !== null &&
//         formattedExpMin > formattedExpMax) {
//       return res.status(400).json({
//         message: 'Minimum experience cannot exceed maximum'
//       });
//     }

//     if (formattedMinSalary !== null &&
//         formattedMaxSalary !== null &&
//         formattedMinSalary > formattedMaxSalary) {
//       return res.status(400).json({
//         message: 'Minimum salary cannot exceed maximum'
//       });
//     }

//     /* ===============================
//        3️⃣ CHECK ACTIVE PLAN
//     =============================== */

//     if (!companyId) {
//   return res.status(400).json({
//     message: "Company ID missing"
//   });
// }


// const [[plan]] = await DB.query(
//   `
//   SELECT
//     cp.plan_id,
//     p.job_post_limit,
//     p.plan_name
//   FROM company_plans cp
//   JOIN plans p
//     ON p.plan_id = cp.plan_id
//   WHERE cp.com_id = ?
//     AND cp.is_active = 1
//     AND cp.end_date >= CURDATE()
//   ORDER BY cp.id DESC
//   LIMIT 1
//   `,
//   [companyId]
// );

//     if (!plan) {
//       return res.status(404).json({
//         message: 'No active plan. Please buy a subscription.'
//       });
//     }

//     /* ===============================
//        4️⃣ CHECK PLAN USAGE
//     =============================== */
//     const [[usage]] = await DB.query(
//       `
//       SELECT job_posts_used
//       FROM recruiter_plan_usage
//       WHERE recruit_id = ? AND com_id = ? AND plan_id = ?
//       `,
//       [recruiter_id, plan.plan_id]
//     );

//     const usedJobs = usage?.job_posts_used || 0;
//     const limit = plan.job_post_limit;

// const isUnlimited = limit === -1;

// if (!isUnlimited && usedJobs >= limit) {


//   if (!companyId) {
//     return res.status(400).json({
//       message: "Company ID missing"
//     });
//   }

//   const [[creditsRow]] = await DB.query(
//     `SELECT credit_balance FROM company_credits WHERE com_id = ?`,
//     [companyId]
//   );

//   if (!creditsRow) {
//     return res.status(400).json({
//       message: "Company credits not initialized"
//     });
//   }

//   const creditsAvailable = creditsRow.credit_balance || 0; // ✅ FIX

//   if (creditsAvailable < JOB_POST_COST) {
//     return res.status(403).json({
//       status: 403,
//       code: "PLAN_QUOTA_EXCEEDED",
//       message: `Your ${plan.plan_name} plan limit reached.`,
//       credits_required: JOB_POST_COST,
//       credits_available: creditsAvailable,
//       action: "BUY_CREDITS"
//     });
//   }

//   const [updateResult] = await DB.execute(
//     `UPDATE company_credits 
//      SET credit_balance = credit_balance - ? 
//      WHERE com_id = ? AND credit_balance >= ?`,
//     [JOB_POST_COST, companyId, JOB_POST_COST]
//   );

//   if (updateResult.affectedRows === 0) {
//     return res.status(403).json({
//       status: 403,
//       message: "Insufficient credits. Please try again."
//     });
//   }
// }
  
    

//     /* ===============================
//        5️⃣ INSERT JOB
//     =============================== */
//     const formattedSkills = Array.isArray(job_skill)
//       ? JSON.stringify(job_skill)
//       : job_skill;

//     const [result] = await DB.execute(
//       `
//       INSERT INTO post_job
//       (job_title, job_location, job_type, job_skill, job_category,
//        company, last_date, job_Qual, job_level,
//        job_expMin, job_expMax,
//        Salary_type, min_salary, max_salary,
//        job_des, recruiter_id)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//       `,
//       [
//         job_title,
//         job_location,
//         job_type,
//         formattedSkills,
//         job_category,
//         company,
//         last_date,
//         job_Qual,
//         job_level,
//         formattedExpMin,
//         formattedExpMax,
//         Salary_type,
//         formattedMinSalary,
//         formattedMaxSalary,
//         job_des,
//         recruiter_id
//       ]
//     );

//     /* ===============================
//        6️⃣ INCREMENT PLAN USAGE
//     =============================== */
//    await DB.execute(
//   `
//   INSERT INTO recruiter_plan_usage 
//   (recruit_id, com_id, plan_id, job_posts_used)
//   VALUES (?, ?, ?, 1)
//   ON DUPLICATE KEY UPDATE 
//     job_posts_used = job_posts_used + 1
//   `,
//   [recruiter_id, companyId, plan.plan_id]
// );
//     /* ===============================
//        7️⃣ ACTIVITY LOG
//     =============================== */
//     await DB.execute(
//       `
//       INSERT INTO recruiter_activity (recruit_id, action, reference_id)
//       VALUES (?, 'job_post', ?)
//       `,
//       [recruiter_id, result.insertId]
//     );

//     return res.status(200).json({
//       status: 200,
//       message: (limit !== -1 && usedJobs >= limit)
//       ? "Job posted using credits"
//       : "Job posted using plan quota"
//     });

//   } catch (error) {
//     console.error('Job post error:', error);
//     return res.status(500).json({
//       message: 'Server error'
//     });
//   }
// };

// module.exports = { PostAjob };

const DB = require('../../config/db');
const {
  calculateRecruiterTrust
} = require('../../services/recruiterTrustService');

const PostAjob = async (req, res) => {

  try {

    /* =====================================================
       1. AUTHENTICATION
    ====================================================== */

    const recruiter_id = req.user?.recruit_id;
    const com_id = req.user?.com_id;

    if (!recruiter_id) {
      return res.status(401).json({
        status: 401,
        message: 'Unauthorized recruiter'
      });
    }

    if (!com_id) {
      return res.status(400).json({
        status: 400,
        message: 'Company ID missing'
      });
    }


    /* =====================================================
       2. GET RECRUITER / COMPANY INFORMATION
    ====================================================== */

    const [[recruiter]] = await DB.execute(
      `
      SELECT
        RL.email,
        RL.com_id,
        AC.com_website
      FROM recruit_login RL
      LEFT JOIN add_company AC
        ON AC.recruiter_id = RL.recruit_id
      WHERE RL.recruit_id = ?
        AND RL.com_id = ?
      LIMIT 1
      `,
      [
        recruiter_id,
        com_id
      ]
    );


    if (!recruiter) {

      return res.status(404).json({
        status: 404,
        message: 'Recruiter not found'
      });

    }


    /* =====================================================
       3. REQUEST DATA
    ====================================================== */

    const {
      job_title,
      job_location,
      job_type,
      job_skill,
      job_category,
      company,
      last_date,
      job_Qual,
      job_level,
      job_expMin,
      job_expMax,
      Salary_type,
      min_salary,
      max_salary,
      job_des
    } = req.body;


    /* =====================================================
       4. REQUIRED FIELD VALIDATION
    ====================================================== */

    if (
      !job_title ||
      !job_location ||
      !job_type ||
      !job_category ||
      !company ||
      !last_date ||
      !job_Qual
    ) {

      return res.status(400).json({
        status: 400,
        message: 'Missing required fields'
      });

    }


    /* =====================================================
       5. NUMERIC VALIDATION
    ====================================================== */

    const formattedExpMin =
      job_expMin !== undefined &&
      job_expMin !== '' &&
      !isNaN(job_expMin)
        ? Number(job_expMin)
        : null;


    const formattedExpMax =
      job_expMax !== undefined &&
      job_expMax !== '' &&
      !isNaN(job_expMax)
        ? Number(job_expMax)
        : null;


    const formattedMinSalary =
      min_salary !== undefined &&
      min_salary !== '' &&
      !isNaN(min_salary)
        ? Number(min_salary)
        : null;


    const formattedMaxSalary =
      max_salary !== undefined &&
      max_salary !== '' &&
      !isNaN(max_salary)
        ? Number(max_salary)
        : null;


    if (
      formattedExpMin !== null &&
      formattedExpMax !== null &&
      formattedExpMin > formattedExpMax
    ) {

      return res.status(400).json({
        status: 400,
        message: 'Minimum experience cannot exceed maximum'
      });

    }


    if (
      formattedMinSalary !== null &&
      formattedMaxSalary !== null &&
      formattedMinSalary > formattedMaxSalary
    ) {

      return res.status(400).json({
        status: 400,
        message: 'Minimum salary cannot exceed maximum'
      });

    }


    /* =====================================================
       6. CHECK ACTIVE COMPANY PLAN
    ====================================================== */

    const [[activePlan]] = await DB.execute(
      `
      SELECT
        cp.id AS company_plan_id,
        cp.plan_id,
        cp.start_date,
        cp.end_date,

        p.plan_name,
        p.job_post_limit

      FROM company_plans cp

      INNER JOIN plans p
        ON p.plan_id = cp.plan_id

      WHERE cp.com_id = ?
        AND cp.is_active = 1
        AND cp.start_date <= CURDATE()
        AND cp.end_date >= CURDATE()

      ORDER BY cp.id DESC

      LIMIT 1
      `,
      [
        com_id
      ]
    );


    /* =====================================================
       7. NO ACTIVE PLAN
    ====================================================== */

    if (!activePlan) {

      return res.status(403).json({

        status: 403,

        code: 'NO_ACTIVE_PLAN',

        message:
          'You need an active plan to post a job.',

        action:
          'CHOOSE_PLAN'

      });

    }


    /* =====================================================
       8. GET COMPANY JOB USAGE
    ====================================================== */

   const [[usage]] = await DB.execute(
  `
  SELECT
    COALESCE(SUM(job_posts_used), 0) AS job_posts_used
  FROM recruiter_plan_usage
  WHERE com_id = ?
    AND plan_id = ?
  `,
  [com_id, activePlan.plan_id]
);

const jobsUsed = Number(usage?.job_posts_used || 0);
const jobLimit = Number(activePlan.job_post_limit);
const isUnlimited = jobLimit === -1;

/* =====================================================
   9. CHECK PLAN LIMIT
====================================================== */

if (!isUnlimited && jobsUsed >= jobLimit) {
  return res.status(403).json({
    status: 403,
    code: 'PLAN_QUOTA_EXCEEDED',
    message: `Your ${activePlan.plan_name} plan allows ${jobLimit} job posts and you have used all available posts.`,
    plan_name: activePlan.plan_name,
    job_post_limit: jobLimit,
    job_posts_used: jobsUsed,
    remaining_jobs: 0,
    action: 'UPGRADE_PLAN'
  });
}

    /* =====================================================
       10. FORMAT SKILLS
    ====================================================== */

    const formattedSkills =
      Array.isArray(job_skill)
        ? JSON.stringify(job_skill)
        : job_skill || null;


    /* =====================================================
       11. INSERT JOB
    ====================================================== */

    const [result] = await DB.execute(
      `
      INSERT INTO post_job
      (
        job_title,
        job_location,
        job_type,
        job_skill,
        job_category,
        company,
        last_date,
        job_Qual,
        job_level,
        job_expMin,
        job_expMax,
        Salary_type,
        min_salary,
        max_salary,
        job_des,
        recruiter_id,
        com_id
      )

      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        job_title,
        job_location,
        job_type,
        formattedSkills,
        job_category,
        company,
        last_date,
        job_Qual,
        job_level,
        formattedExpMin,
        formattedExpMax,
        Salary_type,
        formattedMinSalary,
        formattedMaxSalary,
        job_des,
        recruiter_id,
        com_id
      ]
    );


    /* =====================================================
       12. UPDATE COMPANY PLAN USAGE
    ====================================================== */

    await DB.execute(
      `
      INSERT INTO recruiter_plan_usage
      (
        recruit_id,
        com_id,
        plan_id,
        job_posts_used
      )

      VALUES (?, ?, ?, 1)

      ON DUPLICATE KEY UPDATE

        job_posts_used =
          job_posts_used + 1
      `,
      [
        recruiter_id,
        com_id,
        activePlan.plan_id
      ]
    );


    /* =====================================================
       13. RECRUITER TRUST
    ====================================================== */

    try {

      await calculateRecruiterTrust({

        recruiterId:
          recruiter_id,

        email:
          recruiter?.email || '',

        website:
          recruiter?.com_website || '',

        jdText:
          job_des || ''

      });

    } catch (trustError) {

      console.error(
        'Recruiter trust calculation failed:',
        trustError
      );

      // Do not fail job posting because trust calculation failed
    }


    /* =====================================================
       14. ACTIVITY LOG
    ====================================================== */

    await DB.execute(
      `
      INSERT INTO recruiter_activity
      (
        recruit_id,
        action,
        reference_id
      )

      VALUES (?, 'job_post', ?)
      `,
      [
        recruiter_id,
        result.insertId
      ]
    );


    /* =====================================================
       15. RESPONSE
    ====================================================== */

    const remainingJobs =
      isUnlimited
        ? -1
        : jobLimit - (jobsUsed + 1);


    return res.status(200).json({

      status: 200,

      success: true,

      message:
        `Job posted successfully using ${activePlan.plan_name} plan.`,

      job_id:
        result.insertId,

      plan: {

        plan_id:
          activePlan.plan_id,

        plan_name:
          activePlan.plan_name,

        job_post_limit:
          jobLimit,

        job_posts_used:
          jobsUsed + 1,

        remaining_jobs:
          remainingJobs

      }

    });


  } catch (error) {

    console.error(
      'Job post error:',
      error
    );

    return res.status(500).json({

      status: 500,

      success: false,

      message:
        'Server error while posting job.'

    });

  }

};


module.exports = {
  PostAjob
};
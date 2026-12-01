const DB = require('../../config/db');

const safeJsonParse = (value, fallback) => {
  try {
    if (!value) return fallback;
    if (typeof value === 'object') return value;
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const getShortlistedCandidates = async (req, res) => {
  try {
    const companyId = req.user?.com_id;
    const recruiter_id = req.user?.recruit_id;

    if (!recruiter_id || !companyId) {
      return res.status(400).json({
        status: 400,
        message: "recruiter_id and company required"
      });
    }

    // ✅ MAIN QUERY
    const [rows] = await DB.query(`
      SELECT 
        sc.id,
        sc.recruiter_id,
        sc.com_id,
        sc.job_id,
        sc.candidate_id,
        sc.status,
        sc.skills,
        sc.match_reasons,
        sc.created_at,

        sc.pipeline_stage,
        sc.interview_date,
        sc.recruiter_notes,
        sc.rejection_reason,

        u.name,
        u.email,
        u.mobile,

        b.full_name,
        b.cur_location,
        b.user_position,
        b.jobExpyears

      FROM shortlisted_candidates sc
      LEFT JOIN users u ON u.user_id = sc.candidate_id
      LEFT JOIN basic_details b ON b.users_id = sc.candidate_id

      WHERE sc.recruiter_id = ?
      AND sc.com_id = ?
      ORDER BY sc.created_at DESC
    `, [recruiter_id, companyId]);

    // ✅ FORMAT
    const result = rows.map(row => ({
      ...row,
      skills: safeJsonParse(row.skills, []),
      match_reasons: safeJsonParse(row.match_reasons, {}),

      pipeline_stage: row.pipeline_stage || 'Applied',
      interview_date: row.interview_date || null,
      recruiter_notes: row.recruiter_notes || '',
      rejection_reason: row.rejection_reason || ''
    }));

    // ✅ PLAN INFO
    const [planRows] = await DB.query(`
      SELECT cp.*, p.shortlist_limit
      FROM company_plans cp
      JOIN plans p ON p.plan_id = cp.plan_id
      WHERE cp.com_id = ?
      ORDER BY cp.id DESC
      LIMIT 1
    `, [companyId]);

    const activePlan = planRows[0];

    const [[countRow]] = await DB.query(`
      SELECT COUNT(*) as total
      FROM shortlisted_candidates
      WHERE com_id = ?
    `, [companyId]);

    const [[creditRow]] = await DB.query(`
      SELECT credit_balance
      FROM company_credits
      WHERE com_id = ?
    `, [companyId]);

    const shortlistLimit = activePlan?.shortlist_limit ?? 0;
    const used = countRow.total;
    const credits = creditRow?.credit_balance || 0;

    // ✅ FINAL RESPONSE (ONLY ONE ARRAY)
    res.status(200).json({
      status: 200,
      message: "Shortlisted candidates fetched successfully",
      data: result,
      usage: {
        planLimit: shortlistLimit === -1 ? "unlimited" : shortlistLimit,
        used,
        remaining:
          shortlistLimit === -1
            ? "unlimited"
            : Math.max(0, shortlistLimit - used),
        credits
      }
    });

  } catch (error) {
    console.error("Get Shortlist Error:", error);

    res.status(500).json({
      status: 500,
      message: "Failed to fetch shortlisted candidates"
    });
  }
};

module.exports = { getShortlistedCandidates };
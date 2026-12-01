const DB = require('../../config/db');

const shortlistCandidate = async (req, res) => {
  try {
    const { candidate_ids, status } = req.body;

    let skills = req.body.skills;
    let match_reasons = req.body.match_reasons;

    const companyId = req.user?.com_id;
    const recruiter_id = req.user?.recruit_id;

    const finalStatus = status || 'shortlisted'; // ✅ DEFAULT STATUS

    /* ===============================
       VALIDATION
    =============================== */
    if (!recruiter_id || !candidate_ids) {
      return res.status(400).json({
        status: 400,
        message: "recruiter_id and candidate_id(s) required"
      });
    }

    if (!companyId) {
      return res.status(400).json({
        status: 400,
        message: "Company ID missing"
      });
    }

    /* ===============================
       NORMALIZE CANDIDATES
    =============================== */
    let finalCandidateIds = [];

    if (candidate_ids) {
      finalCandidateIds = [candidate_ids];
    }

    if (Array.isArray(candidate_ids)) {
      finalCandidateIds = [...new Set(candidate_ids)];
    }

    if (!finalCandidateIds.length) {
      return res.status(400).json({
        status: 400,
        message: "No valid candidates provided"
      });
    }

    /* ===============================
       NORMALIZE SKILLS
    =============================== */
    if (typeof skills === 'string') {
      skills = skills.split(',').map(s => s.trim()).filter(Boolean);
    }

    if (!Array.isArray(skills)) {
      skills = [];
    }

    /* ===============================
       NORMALIZE MATCH REASONS
    =============================== */
    if (typeof match_reasons === 'string') {
      try {
        match_reasons = JSON.parse(match_reasons);
      } catch {
        match_reasons = {};
      }
    }

    match_reasons = {
      matchedSkills: match_reasons?.matchedSkills || [],
      missingSkills: match_reasons?.missingSkills || [],
      experience: match_reasons?.experience || null,
      position: match_reasons?.position || null
    };

    /* ===============================
       FETCH EXISTING CANDIDATES
    =============================== */
    const [existing] = await DB.query(`
      SELECT candidate_id
      FROM shortlisted_candidates
      WHERE com_id = ?
      AND candidate_id IN (?)
    `, [companyId, finalCandidateIds]);

    const existingIds = existing.map(e => e.candidate_id);

    /* ===============================
       ✅ UPDATE EXISTING STATUS
    =============================== */
    if (existingIds.length) {
      await DB.query(`
        UPDATE shortlisted_candidates
        SET status = ?
        WHERE com_id = ?
        AND candidate_id IN (?)
      `, [finalStatus, companyId, existingIds]);
    }

    /* ===============================
       FILTER NEW CANDIDATES
    =============================== */
    const newCandidateIds = finalCandidateIds.filter(
      id => !existingIds.includes(id)
    );

    /* ===============================
       FETCH PLAN
    =============================== */
    const [planRows] = await DB.query(`
      SELECT cp.*, p.shortlist_limit
      FROM company_plans cp
      JOIN plans p ON p.plan_id = cp.plan_id
      WHERE cp.com_id = ?
      ORDER BY cp.id DESC
      LIMIT 1
    `, [companyId]);

    const activePlan = planRows[0];

    let shortlistLimit = activePlan?.shortlist_limit ?? 0;

    /* ===============================
       FETCH CREDITS
    =============================== */
    const [[creditRow]] = await DB.query(`
      SELECT credit_balance 
      FROM company_credits 
      WHERE com_id = ?
    `, [companyId]);

    let credits = creditRow?.credit_balance || 0;

    /* ===============================
       COMPANY USAGE
    =============================== */
    const [[countRow]] = await DB.query(`
      SELECT COUNT(*) as total
      FROM shortlisted_candidates
      WHERE com_id = ?
    `, [companyId]);

    const currentCount = countRow.total;

    let remainingPlan = shortlistLimit === -1
      ? Infinity
      : shortlistLimit - currentCount;

    /* ===============================
       APPLY PLAN + CREDITS
    =============================== */
    let allowedIds = [];
    let usedCredits = 0;

    if (remainingPlan > 0) {
      allowedIds = newCandidateIds.slice(0, remainingPlan);
    } else if (credits > 0) {
      const usable = Math.min(credits, newCandidateIds.length);
      allowedIds = newCandidateIds.slice(0, usable);

      usedCredits = usable;

      await DB.query(`
        UPDATE company_credits
        SET credit_balance = credit_balance - ?
        WHERE com_id = ?
      `, [usable, companyId]);

    } else if (newCandidateIds.length) {
      return res.status(403).json({
        status: 403,
        message: "Plan limit reached and no credits left. Please upgrade.",
        upgradeRequired: true
      });
    }

    /* ===============================
       INSERT NEW (WITH UPDATED STATUS)
    =============================== */
    if (allowedIds.length) {
      const values = allowedIds.map(id => [
        recruiter_id,
        companyId,
        null,
        id,
        finalStatus,   // ✅ ONLY CHANGE HERE
        JSON.stringify(skills),
        JSON.stringify(match_reasons)
      ]);

      await DB.query(`
        INSERT INTO shortlisted_candidates
        (recruiter_id, com_id, job_id, candidate_id, status, skills, match_reasons)
        VALUES ?
      `, [values]);
    }

    /* ===============================
       RESPONSE
    =============================== */
    res.status(200).json({
      status: 200,
      message:
        finalStatus === 'shortlisted'
          ? "Candidate shortlisted successfully"
          : "Interview scheduled successfully",
      updated: existingIds.length,
      inserted: allowedIds.length,
      usedCredits,
      remainingCredits: credits - usedCredits,
      remainingPlan:
        shortlistLimit === -1
          ? "unlimited"
          : Math.max(0, remainingPlan - allowedIds.length)
    });

  } catch (error) {
    console.error("Shortlist Error:", error);

    res.status(500).json({
      status: 500,
      message: "Operation failed",
      error: error.message
    });
  }
};

module.exports = { shortlistCandidate };
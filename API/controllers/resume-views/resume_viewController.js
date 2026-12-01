const path = require('path');
const fs = require('fs');
const mime = require('mime-types');
const DB = require('../../config/db');
const checkResumeLimit = require('./checkResumeLimitController');

const viewResume = async (req, res) => {
  try {
    const recruiter_id = req.user.recruit_id;
    const com_id = req.user.com_id;

    const { candidate_id } = req.query;

    if (!candidate_id) {
      return res.status(400).json({ message: 'candidate_id required' });
    }

    // 🔥 LIMIT CHECK
    const limitCheck = await checkResumeLimit(com_id, recruiter_id, 'view');

    // ❌ BLOCK CASES
    if (!limitCheck.allowed) {
      let message = "Resume view not allowed";

      if (limitCheck.reason === 'NO_ACTIVE_PLAN') {
        message = "Please purchase a plan to view resumes";
      } else if (limitCheck.reason === 'LIMIT_AND_CREDITS_EXCEEDED') {
        message = "View limit reached and no credits remaining";
      }

      return res.status(403).json({ message });
    }

    // 🔥 CREDIT DEDUCTION (SAFE)
    if (limitCheck.usedCredit && limitCheck.plan_row_id) {
      await DB.query(`
        UPDATE company_plans
        SET credits_remaining = GREATEST(credits_remaining - 1, 0)
        WHERE id = ?
      `, [limitCheck.plan_row_id]);
    }

    // 📄 Get resume
    const [[resume]] = await DB.query(
      `SELECT resume_upload FROM basic_details WHERE users_id = ?`,
      [candidate_id]
    );

    if (!resume?.resume_upload) {
      return res.status(404).json({
        message: 'Resume not found'
      });
    }

    // 📁 File path
    const filePath = path.join(
      process.cwd(),
      'uploads',
      'resume',
      resume.resume_upload
    );

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        message: 'Resume file missing'
      });
    }

    // 🔥 TRACK ACTIVITY (company + recruiter)
await DB.query(`
  INSERT INTO resume_activity
  (recruiter_id, com_id, candidate_id, action, view_count, created_at)
  VALUES (?, ?, ?, 'view', 1, NOW())
  ON DUPLICATE KEY UPDATE
    view_count = view_count + 1,
    created_at = NOW()
`, [recruiter_id, com_id, candidate_id]);


    // 📤 SEND FILE (INLINE VIEW)
    res.setHeader(
      'Content-Type',
      mime.lookup(filePath) || 'application/pdf'
    );
    res.setHeader('Content-Disposition', 'inline');

    return res.sendFile(filePath);

  } catch (err) {
    console.error("View Resume Error:", err);
    return res.status(500).json({
      message: 'Internal server error'
    });
  }
};

module.exports = { viewResume };
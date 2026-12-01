const path = require('path');
const fs = require('fs');
const DB = require('../../config/db');
const checkResumeLimit = require('./checkResumeLimitController');

const downloadResume = async (req, res) => {
  try {
    const recruiter_id = req.user.recruit_id;
    const com_id = req.user.com_id;

    const { candidate_id } = req.query;

    if (!candidate_id) {
      return res.status(400).json({ message: 'Candidate ID required' });
    }

    // 🔥 LIMIT CHECK
    const limitCheck = await checkResumeLimit(com_id, recruiter_id, 'download');

    // ❌ BLOCK CASES
    if (!limitCheck.allowed) {
      let message = "Download limit and credits exhausted";

      if (limitCheck.reason === 'NO_ACTIVE_PLAN') {
        message = "Please purchase a plan to download resumes";
      } else if (limitCheck.reason === 'LIMIT_AND_CREDITS_EXCEEDED') {
        message = "Download limit reached and no credits remaining";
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

    // 1️⃣ Fetch resume
    const [rows] = await DB.query(
      `SELECT resume_upload FROM basic_details WHERE users_id = ?`,
      [candidate_id]
    );

    const resume = rows[0];

    if (!resume?.resume_upload) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    const resumeFile = path.basename(resume.resume_upload);

    const filePath = path.join(
      process.cwd(),
      'uploads',
      'resume',
      resumeFile
    );

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Resume file missing' });
    }

    // 🔥 TRACK ACTIVITY (company + recruiter)
    await DB.query(
      `INSERT INTO resume_activity 
       (recruiter_id, com_id, candidate_id, action, download_count, created_at)
       VALUES (?, ?, ?, 'download', 1, NOW())
       ON DUPLICATE KEY UPDATE 
         download_count = download_count + 1,
         created_at = NOW()`,
      [recruiter_id, com_id, candidate_id]
    );

    // 2️⃣ SEND FILE
    const stat = fs.statSync(filePath);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Length', stat.size);
    res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${resumeFile}"`
    );

    fs.createReadStream(filePath).pipe(res);

  } catch (err) {
    console.error('Download Resume Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { downloadResume };
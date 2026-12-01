const DB = require('../config/db');

const verifyCandidate = async (req, res) => {
  try {
    const {
      candidate_id,
      status,
      notes
    } = req.body;

    const recruiter_id = req.user.recruit_id;
    const com_id = req.user.com_id;

    if (!candidate_id || !status) {
      return res.status(400).json({
        status: 400,
        message: "candidate_id and status required"
      });
    }

    await DB.execute(
      `
      UPDATE users
      SET
        verification_status = ?,
        verified_by = ?,
        verified_at = NOW(),
        verification_notes = ?
      WHERE id = ?
        AND com_id = ?
      `,
      [
        status,
        recruiter_id,
        notes || null,
        candidate_id,
        com_id
      ]
    );

    return res.status(200).json({
      status: 200,
      message: "Candidate verification updated"
    });

  } catch (error) {
    console.error("Verify Candidate Error:", error);

    return res.status(500).json({
      status: 500,
      message: "Failed to update verification",
      error: error.message
    });
  }
};

module.exports = { verifyCandidate };
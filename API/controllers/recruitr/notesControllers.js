const DB = require('../../config/db');

const NotesRecruit = async (req, res) => {
  try {
    const {
      notes,
      candidate_id,
      job_id,
      note_type,
      priority,
      follow_up_date,
      status
    } = req.body;

    // ✅ Get secure values from JWT token
    const recruiter_id = req.user.recruit_id;
    const com_id = req.user.com_id;

    /* ===============================
       Validation
    =============================== */

    if (!recruiter_id) {
      return res.status(400).json({
        status: 400,
        message: "Recruiter ID missing from token"
      });
    }

    if (!com_id) {
      return res.status(400).json({
        status: 400,
        message: "Company ID missing from token"
      });
    }

    if (!notes || notes.trim() === "") {
      return res.status(400).json({
        status: 400,
        message: "Notes are required"
      });
    }

    /* ===============================
       Safe Defaults
    =============================== */

    const safeCandidateId =
      candidate_id && !isNaN(candidate_id)
        ? Number(candidate_id)
        : null;

    const safeJobId =
      job_id && !isNaN(job_id)
        ? Number(job_id)
        : null;

    const safeNoteType =
      note_type && note_type.trim() !== ""
        ? note_type.trim()
        : "MANUAL_NOTE";

    const safePriority =
      priority &&
      ["normal", "high", "urgent"].includes(priority.toLowerCase())
        ? priority.toLowerCase()
        : "normal";

    const safeFollowUpDate =
      follow_up_date && follow_up_date.trim() !== ""
        ? follow_up_date
        : null;

    const safeStatus =
      status && status.trim() !== ""
        ? status.trim()
        : "open";

    /* ===============================
       Insert Recruiter Note
    =============================== */

    const [result] = await DB.execute(
      `
      INSERT INTO notes_rce
      (
        notes,
        recruiter_id,
        candidate_id,
        job_id,
        com_id,
        note_type,
        priority,
        follow_up_date,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        notes.trim(),
        recruiter_id,
        safeCandidateId,
        safeJobId,
        com_id,
        safeNoteType,
        safePriority,
        safeFollowUpDate,
        safeStatus
      ]
    );

    /* ===============================
       Success Response
    =============================== */

    return res.status(200).json({
      status: 200,
      message: "Recruiter note created successfully!",
      result
    });

  } catch (error) {
    console.error("Database error:", error);

    return res.status(500).json({
      status: 500,
      message: "Database error occurred.",
      error: error.message
    });
  }
};

module.exports = {
  NotesRecruit
};
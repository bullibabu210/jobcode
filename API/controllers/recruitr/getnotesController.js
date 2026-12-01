const DB = require('../../config/db');

const GetRecruiterNotes = async (req, res) => {
  try {
    // ✅ Secure values from JWT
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

    /* ===============================
       Get Notes by com_id
       + Recruiter Name
       + Candidate Name
       (Removed post_job table join)
    =============================== */

    const [result] = await DB.execute(
      `
      SELECT
        n.id,
        n.notes,
        n.recruiter_id,
        n.candidate_id,
        n.job_id,
        n.com_id,
        n.note_type,
        n.priority,
        n.follow_up_date,
        n.status,
        n.created_at,
        n.updated_at,

        -- Recruiter Name
        r.name AS recruiter_name,

        -- Candidate Name
        c.name AS candidate_name

      FROM notes_rce n

      /* Recruiter Table */
      LEFT JOIN recruit_login r
        ON n.recruiter_id = r.recruit_id

      /* Candidate Table */
      LEFT JOIN users c
        ON n.candidate_id = c.user_id

      WHERE n.com_id = ?

      ORDER BY n.id DESC
      `,
      [com_id]
    );

    /* ===============================
       No Data Found
    =============================== */

    if (result.length === 0) {
      return res.status(200).json({
        status: 200,
        message: "No recruiter notes found.",
        total_notes: 0,
        result: []
      });
    }

    /* ===============================
       Success Response
    =============================== */

    return res.status(200).json({
      status: 200,
      message: "Recruiter notes fetched successfully.",
      total_notes: result.length,
      result
    });

  } catch (error) {
    console.error("Get recruiter notes error:", error);

    return res.status(500).json({
      status: 500,
      message: "Database error occurred.",
      error: error.message
    });
  }
};

module.exports = {
  GetRecruiterNotes
};
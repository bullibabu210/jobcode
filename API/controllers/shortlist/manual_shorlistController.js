const DB = require('../../config/db');

const manual_update_Candidate_Status = async (req, res) => {
  try {
    const {
      id,
      status,
      recruiter_notes,
      interview_date,
      rejection_reason
    } = req.body;

    // ✅ Get from JWT token (secure)
    const recruiter_id = req.user.recruit_id;
    const com_id = req.user.com_id;

    /* ===============================
       Mandatory Validation
    =============================== */

    if (!id) {
      return res.status(400).json({
        status: 400,
        error: "Candidate id is required"
      });
    }

    if (!recruiter_id) {
      return res.status(400).json({
        status: 400,
        error: "Recruiter ID missing from token"
      });
    }

    if (!com_id) {
      return res.status(400).json({
        status: 400,
        error: "Company ID missing from token"
      });
    }

    if (!status) {
      return res.status(400).json({
        status: 400,
        error: "Status is mandatory"
      });
    }

    if (!recruiter_notes || recruiter_notes.trim() === "") {
      return res.status(400).json({
        status: 400,
        error: "recruiter_notes is mandatory"
      });
    }

    /* ===============================
       Conditional Validation
    =============================== */

    if (
      status === "INTERVIEW" &&
      (!interview_date || interview_date.trim() === "")
    ) {
      return res.status(400).json({
        status: 400,
        error: "interview_date is required for INTERVIEW status"
      });
    }

    if (
      status === "REJECTED" &&
      (!rejection_reason || rejection_reason.trim() === "")
    ) {
      return res.status(400).json({
        status: 400,
        error: "rejection_reason is required for REJECTED status"
      });
    }

    /* ===============================
       Pipeline Stage Mapping
    =============================== */

    let pipeline_stage = null;

    switch (status) {
      case "ADVANCED":
        pipeline_stage = "INTERVIEW_READY";
        break;

      case "ON_HOLD":
        pipeline_stage = "WAITING";
        break;

      case "INTERVIEW":
        pipeline_stage = "INTERVIEW_ROUND_1";
        break;

      case "PIPELINE":
        pipeline_stage = "IN_PROGRESS";
        break;

      case "REJECTED":
        pipeline_stage = "CLOSED";
        break;

      case "SELECTED":
        pipeline_stage = "HIRED";
        break;

      default:
        return res.status(400).json({
          status: 400,
          error: "Invalid status"
        });
    }

    /* ===============================
       Safe Values
    =============================== */

    const safeInterviewDate =
      interview_date &&
      interview_date.trim() !== ""
        ? interview_date
        : null;

    const safeRejectionReason =
      rejection_reason &&
      rejection_reason.trim() !== ""
        ? rejection_reason
        : null;

    /* ===============================
       Update Candidate Status
    =============================== */

    const [result] = await DB.execute(
      `
      UPDATE shortlisted_candidates
      SET
        status = ?,
        pipeline_stage = ?,
        interview_date = ?,
        rejection_reason = ?,
        recruiter_notes = ?,
        updated_at = NOW()
      WHERE id = ?
        AND recruiter_id = ?
        AND com_id = ?
      `,
      [
        status,
        pipeline_stage,
        safeInterviewDate,
        safeRejectionReason,
        recruiter_notes,
        id,
        recruiter_id,
        com_id
      ]
    );

    /* ===============================
       No Row Updated
    =============================== */

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: 404,
        message: "Candidate not found or unauthorized access"
      });
    }

    /* ===============================
       Success Response
    =============================== */

    return res.status(200).json({
      status: 200,
      message: "Candidate status updated successfully"
    });

  } catch (error) {
    console.error("Update candidate status error:", error);

    return res.status(500).json({
      status: 500,
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = {
  manual_update_Candidate_Status
};
const DB = require('../../config/db');

const updateCandidateStatus = async (req, res) => {
  try {

    const {
      id,
      status,
      recruiter_notes,
      interview_date,
      interviewer_name,
      meeting_link,
      rejection_reason
    } = req.body;

    const recruiter_id = req.user?.recruit_id;
    const com_id = req.user?.com_id;

    /* ===============================
       Mandatory Validation
    =============================== */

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
        error: "status is mandatory"
      });
    }

    if (!recruiter_notes || recruiter_notes.trim() === "") {
      return res.status(400).json({
        status: 400,
        error: "recruiter_notes is mandatory"
      });
    }

    /* ===============================
       Allowed ATS Stages
    =============================== */

   const validStatuses = [
  "SCREENING",
  "SHORTLISTED",
  "INTERVIEW_ROUND_1",
  "INTERVIEW_ROUND_2",
  "FINAL_ROUND",
  "SELECTED",
  "ON_HOLD",
  "REJECTED"
];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        status: 400,
        error: "Invalid status"
      });
    }

    /* ===============================
       Interview Validation
    =============================== */

 if (
  [
    "INTERVIEW_ROUND_1",
    "INTERVIEW_ROUND_2",
    "FINAL_ROUND"
  ].includes(status)
) {

  if (!interview_date) {
    return res.status(400).json({
      status: 400,
      error: "Interview date is required"
    });
  }

  if (!interviewer_name || interviewer_name.trim() === "") {
    return res.status(400).json({
      status: 400,
      error: "Interviewer name is required"
    });
  }

  if (!meeting_link || meeting_link.trim() === "") {
    return res.status(400).json({
      status: 400,
      error: "Meeting link is required"
    });
  }
}

    /* ===============================
       Rejection Validation
    =============================== */

    if (
      status === "REJECTED" &&
      (!rejection_reason || rejection_reason.trim() === "")
    ) {
      return res.status(400).json({
        status: 400,
        error: "Rejection reason is required"
      });
    }

    /* ===============================
       Safe Values
    =============================== */

    const safeInterviewDate =
      interview_date?.trim()
        ? interview_date
        : null;

    const safeInterviewerName =
      interviewer_name?.trim()
        ? interviewer_name
        : null;

    const safeMeetingLink =
      meeting_link?.trim()
        ? meeting_link
        : null;

    const safeRejectionReason =
      rejection_reason?.trim()
        ? rejection_reason
        : null;

    /* ===============================
       Pipeline Stage
    =============================== */

    const pipeline_stage = status;

    /* ===============================
       Update ATS Candidate
    =============================== */

    const [result] = await DB.execute(
      `
      UPDATE ats_shortlist
      SET
          status = ?,
          pipeline_stage = ?,
          interview_date = ?,
          interviewer_name = ?,
          meeting_link = ?,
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
        safeInterviewerName,
        safeMeetingLink,
        safeRejectionReason,
        recruiter_notes,
        id,
        recruiter_id,
        com_id
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: 404,
        message: "Candidate not found"
      });
    }

    return res.status(200).json({
      status: 200,
      success: true,
      message: "Candidate status updated successfully",
      current_stage: pipeline_stage
    });

  } catch (err) {

    console.error(
      "Update Candidate Status Error:",
      err
    );

    return res.status(500).json({
      status: 500,
      error: err.message
    });

  }
};

module.exports = {
  updateCandidateStatus
};
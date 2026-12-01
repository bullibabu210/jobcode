const DB = require('../../config/db');

const deleteTeamMember = async (req, res) => {
  try {
    
    const { recruit_id } = req.query;

    // Logged-in user details from JWT
    const currentUserRole = req.user.role_id; // 1 = Admin, 2 = Recruiter
    const com_id = req.user.com_id;

    /* ===============================
       🔎 Validation
    =============================== */
    if (!recruit_id) {
      return res.status(400).json({
        status: 400,
        message: "recruit_id is required"
      });
    }

    /* ===============================
       🔍 Check Member Exists
    =============================== */
    const [[existingMember]] = await DB.execute(
      `
      SELECT
        recruit_id,
        role_id,
        name
      FROM recruit_login
      WHERE recruit_id = ?
        AND com_id = ?
      LIMIT 1
      `,
      [recruit_id, com_id]
    );

    if (!existingMember) {
      return res.status(404).json({
        status: 404,
        message: "Team member not found"
      });
    }

    const targetRoleId = Number(existingMember.role_id);

    /*
      role_id rules

      1 = Admin
      2 = Recruiter
      3 = Interviewer
    */

    /* ===============================
       🔒 Never delete Admin
    =============================== */
    if (targetRoleId === 1) {
      return res.status(400).json({
        status: 400,
        message: "Admin cannot be deleted"
      });
    }

    /* ===============================
       Permission Rules

       Admin (1):
       ✔ delete Recruiter
       ✔ delete Interviewer

       Recruiter (2):
       ✘ cannot delete Recruiter
       ✔ can delete Interviewer

       Interviewer (3):
       ✘ cannot delete anyone
    =============================== */

    // Interviewer cannot delete anyone
    if (currentUserRole === 3) {
      return res.status(400).json({
        status: 400,
        message: "Interviewer cannot delete team members"
      });
    }

    // Recruiter cannot delete Recruiter
    if (currentUserRole === 2 && targetRoleId === 2) {
      return res.status(400).json({
        status: 400,
        message: "Recruiter cannot delete another recruiter"
      });
    }

    // Recruiter can only delete Interviewer
    if (currentUserRole === 2 && targetRoleId !== 3) {
      return res.status(400).json({
        status: 400,
        message: "Recruiter can only delete Interviewer"
      });
    }

    /* ===============================
       Soft Delete Recommended
    =============================== */
    await DB.execute(
      `
      UPDATE recruit_login
      SET
        is_active = 0,
        updated_at = NOW()
      WHERE recruit_id = ?
        AND com_id = ?
      `,
      [recruit_id, com_id]
    );

    /* ===============================
       Success Response
    =============================== */
    return res.status(200).json({
      status: 200,
      message:
        targetRoleId === 2
          ? "Recruiter deleted successfully"
          : "Interviewer deleted successfully"
    });

  } catch (error) {
    console.error("Delete Team Member Error:", error);

    return res.status(500).json({
      status: 500,
      message: "Failed to delete team member",
      error: error.message
    });
  }
};

module.exports = {
  deleteTeamMember
};
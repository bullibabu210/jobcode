const bcrypt = require('bcrypt');
const DB = require('../../config/db');

const updateRecruiter = async (req, res) => {
  try {
    const {
      recruit_id,          // selected recruiter/interviewer id (from frontend)
      name,
      email,
      password,
      role_id,
      specialization
    } = req.body;

    // Logged-in user details (from JWT)
    const currentUserRole = req.user.role_id; // who is editing
    const com_id = req.user.com_id;           // secure company id from token

    /* ===============================
       🔐 Only Admin Can Update
    =============================== */
    if (currentUserRole !== 1) {
      return res.status(400).json({
        status: 400,
        message: "Only company admin can update team members"
      });
    }

    /* ===============================
       🔎 Basic Validation
    =============================== */
    if (!recruit_id) {
      return res.status(400).json({
        status: 400,
        message: "recruit_id is required"
      });
    }

    if (!name || !email || !role_id) {
      return res.status(400).json({
        status: 400,
        message: "Name, email and role are required"
      });
    }

    // only recruiter + interviewer update here
    if (![2, 3].includes(Number(role_id))) {
      return res.status(400).json({
        status: 400,
        message: "Only Recruiter and Interviewer roles can be updated here"
      });
    }

    /* ===============================
       🔍 Check Team Member Exists
       + Get Old Role
    =============================== */
    const [[existingMember]] = await DB.execute(
      `
      SELECT recruit_id, role_id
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

    const oldRoleId = Number(existingMember.role_id);
    const newRoleId = Number(role_id);

    /* ===============================
       🔒 Admin Protection

       If selected member is Admin,
       block update from team management
    =============================== */
    if (oldRoleId === 1) {
      return res.status(400).json({
        status: 400,
        message: "Admin details cannot be updated from team management"
      });
    }

    /* ===============================
       🔥 Recruiter Seat Check

       Only if:
       Interviewer → Recruiter
    =============================== */
    if (oldRoleId !== 2 && newRoleId === 2) {
      if (!req.companyPlan) {
        return res.status(400).json({
          status: 400,
          message: "No active company plan found"
        });
      }

      const baseLimit = Number(req.companyPlan.recruiter_limit);

      const [[countRows]] = await DB.execute(
        `
        SELECT COUNT(*) AS total
        FROM recruit_login
        WHERE com_id = ?
          AND role_id IN (1, 2)
        `,
        [com_id]
      );

      const currentSeatsUsed = Number(countRows.total || 0);

      if (currentSeatsUsed >= baseLimit) {
        return res.status(400).json({
          status: 400,
          message: "Recruiter limit reached for current plan"
        });
      }
    }

    /* ===============================
       🎯 Interviewer Validation
    =============================== */
    if (
      newRoleId === 3 &&
      (!specialization || specialization.trim() === "")
    ) {
      return res.status(400).json({
        status: 400,
        message: "Specialization is required for Interviewer"
      });
    }

    /* ===============================
       📧 Normalize Email
    =============================== */
    const normalizedEmail = email.toLowerCase().trim();

    /* ===============================
       🔁 Duplicate Email Check
    =============================== */
    const [duplicateEmail] = await DB.execute(
      `
      SELECT recruit_id
      FROM recruit_login
      WHERE email = ?
        AND recruit_id != ?
      `,
      [normalizedEmail, recruit_id]
    );

    if (duplicateEmail.length > 0) {
      return res.status(409).json({
        status: 409,
        message: "Email already registered"
      });
    }

    /* ===============================
       🌐 Get Company Domain
    =============================== */
    const [[company]] = await DB.execute(
      `
      SELECT company_domain
      FROM recruit_login
      WHERE com_id = ?
      LIMIT 1
      `,
      [com_id]
    );

    if (!company || !company.company_domain) {
      return res.status(400).json({
        status: 400,
        message: "Company domain not found"
      });
    }

    const companyDomain = company.company_domain;

    /* ===============================
       🔑 Password Logic
    =============================== */
    let hashedPassword = null;

    if (password && password.trim() !== "") {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const finalSpecialization =
      newRoleId === 3
        ? specialization.trim()
        : null;

    /* ===============================
       💾 Update Member
    =============================== */
    if (hashedPassword) {
      await DB.execute(
        `
        UPDATE recruit_login
        SET
          name = ?,
          email = ?,
          password = ?,
          role_id = ?,
          specialization = ?,
          company_domain = ?,
          updated_at = NOW()
        WHERE recruit_id = ?
          AND com_id = ?
        `,
        [
          name,
          normalizedEmail,
          hashedPassword,
          newRoleId,
          finalSpecialization,
          companyDomain,
          recruit_id,
          com_id
        ]
      );
    } else {
      await DB.execute(
        `
        UPDATE recruit_login
        SET
          name = ?,
          email = ?,
          role_id = ?,
          specialization = ?,
          company_domain = ?,
          updated_at = NOW()
        WHERE recruit_id = ?
          AND com_id = ?
        `,
        [
          name,
          normalizedEmail,
          newRoleId,
          finalSpecialization,
          companyDomain,
          recruit_id,
          com_id
        ]
      );
    }

    return res.status(200).json({
      status: 200,
      message:
        newRoleId === 2
          ? "Recruiter updated successfully"
          : "Interviewer updated successfully"
    });

  } catch (error) {
    console.error("Update Team Member Error:", error);

    return res.status(500).json({
      status: 500,
      message: "Failed to update team member",
      error: error.message
    });
  }
};

module.exports = {
  updateRecruiter
};
const bcrypt = require('bcrypt');
const DB = require('../../config/db');

const createRecruiter = async (req, res) => {
  try {

    const { name, email, password, role_id } = req.body;
    const { com_id, role_id: currentUserRole } = req.user;

    /* ===============================
       🔐 Only Admin Can Create
    =============================== */
    if (currentUserRole !== 1) {
      return res.status(400).json({
        status: 400,
        message: "Only company admin can create team members"
      });
    }

    /* ===============================
       🔎 Basic Validation
    =============================== */
    if (!name || !email || !role_id) {
      return res.status(400).json({
        status: 400,
        message: "Name, email and role are required"
      });
    }

    if (![2, 3].includes(Number(role_id))) {
      return res.status(400).json({
        status: 400,
        message: "Invalid role selected"
      });
    }

    /* ===============================
       🔥 Recruiter Seat Limit Check
       (Only for role_id = 2)
    =============================== */
    if (Number(role_id) === 2) {

      if (!req.companyPlan) {
        return res.status(400).json({
          status: 400,
          message: "No active company plan found"
        });
      }

      const baseLimit = Number(req.companyPlan.recruiter_limit);

      // Count Admin + Recruiters
      const [countRows] = await DB.execute(
        `
        SELECT COUNT(*) AS total
        FROM recruit_login
        WHERE com_id = ?
          AND role_id IN (1, 2)
        `,
        [com_id]
      );

      const currentSeatsUsed = Number(countRows[0].total);

      console.log("---- SEAT DEBUG ----");
      console.log("Base Limit:", baseLimit);
      console.log("Used Seats:", currentSeatsUsed);

      if (currentSeatsUsed >= baseLimit) {
        return res.status(400).json({
          status: 400,
          message: "Recruiter limit reached for this plan"
        });
      }
    }

    /* ===============================
       📧 Normalize Email
    =============================== */
    const normalizedEmail = email.toLowerCase().trim();

    /* ===============================
       🔁 Duplicate Email Check
    =============================== */
    const [existing] = await DB.execute(
      `SELECT recruit_id FROM recruit_login WHERE email = ?`,
      [normalizedEmail]
    );

    if (existing.length > 0) {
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
       🔑 Hash Password
    =============================== */
    if (!password) {
      return res.status(400).json({
        status: 400,
        message: "Password is required"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    /* ===============================
       💾 Insert Recruiter
    =============================== */
    await DB.execute(
      `
      INSERT INTO recruit_login
      (name, email, password, role_id, com_id, company_domain, is_verified, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
      `,
      [name, normalizedEmail, hashedPassword, role_id, com_id, companyDomain, 1]
    );

    /* ===============================
       ✅ Success Response
    =============================== */
    return res.status(200).json({
      status: 200,
     message:
  Number(role_id) === 2
    ? "Recruiter created successfully (Plan seat used)"
    : "Interviewer created successfully"
    });

  } catch (error) {
    console.error("Create Team Member Error:", error);
    return res.status(500).json({
      status: 500,
      message: "Failed to create team member"
    });
  }
};

module.exports = { createRecruiter };
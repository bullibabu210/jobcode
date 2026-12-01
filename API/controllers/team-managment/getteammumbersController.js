const DB = require('../../config/db');

const getTeamMembers = async (req, res) => {
  try {
    /* ===============================
       Secure values from JWT token
    =============================== */
    const recruiter_id = req.user.recruit_id;
    const com_id = req.user.com_id;
    const currentUserRole = req.user.role_id;

    /* ===============================
       Only Admin Can View
    =============================== */
    if (currentUserRole !== 1) {
      return res.status(403).json({
        status: 403,
        message: "Only company admin can view team members"
      }); 
    }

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
       Get Active Plan Details
    =============================== */
    const [[plan]] = await DB.execute(
      `
      SELECT
        p.plan_name,
        p.recruiter_limit
      FROM company_plans cp
      JOIN plans p
        ON p.plan_id = cp.plan_id
      WHERE cp.com_id = ?
        AND cp.is_active = 1
        AND cp.end_date >= CURDATE()
      ORDER BY cp.id DESC
      LIMIT 1
      `,
      [com_id]
    );

    /* ===============================
       Count Used Recruiter Seats
       (Admin + Recruiters only)
    =============================== */
    const [[seatCount]] = await DB.execute(
      `
      SELECT COUNT(*) AS used_seats
      FROM recruit_login
      WHERE com_id = ?
        AND role_id IN (1, 2)
      `,
      [com_id]
    );

    const usedSeats = Number(seatCount.used_seats || 0);
    const recruiterLimit = Number(plan?.recruiter_limit || 0);

    let remainingSeats = 0;

    if (recruiterLimit === -1) {
      remainingSeats = "Unlimited";
    } else {
      remainingSeats = Math.max(
        recruiterLimit - usedSeats,
        0
      );
    }

    /* ===============================
       Get All Team Members
    =============================== */
    const [members] = await DB.execute(
      `
      SELECT
        recruit_id,
        name,
        email,
        role_id,
        com_id,
        company_domain,
        account_type,
        is_verified,
        created_at,
        updated_at,

        CASE
          WHEN role_id = 1 THEN 'Admin'
          WHEN role_id = 2 THEN 'Recruiter'
          WHEN role_id = 3 THEN 'Interviewer'
          ELSE 'Other'
        END AS role_name

      FROM recruit_login
      WHERE com_id = ?
      ORDER BY recruit_id DESC
      `,
      [com_id]
    );

    /* ===============================
       Success Response
    =============================== */
    return res.status(200).json({
      status: 200,
      message: "Team members fetched successfully",

      plan_summary: {
        plan_name: plan?.plan_name || "No Active Plan",
        recruiter_limit:
          recruiterLimit === -1
            ? "Unlimited"
            : recruiterLimit,
        used_seats: usedSeats,
        remaining_seats: remainingSeats
      },

      total_members: members.length,
      result: members
    });

  } catch (error) {
    console.error(
      "Get Team Members Error:",
      error
    );

    return res.status(500).json({
      status: 500,
      message: "Failed to fetch team members",
      error: error.message
    });
  }
};

module.exports = {
  getTeamMembers
};
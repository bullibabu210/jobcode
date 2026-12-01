const DB = require("../../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* =========================================================
   COMPANY USER LOGIN
========================================================= */

const companyLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 400,
        message: "Email and password required"
      });
    }

    /* ===============================
       FETCH USER + COMPANY + ROLE
    ================================ */
    const [users] = await DB.execute(
      `
      SELECT 
        r.recruit_id,
        r.name,
        r.email,
        r.password,
        r.is_verified,
        r.com_id,
        r.role_id,
        c.com_name,
        cr.role_name
      FROM recruit_login r
      JOIN add_company c ON r.com_id = c.com_id
      JOIN company_roles cr ON r.role_id = cr.role_id
      WHERE r.email = ?
      `,
      [email]
    );

    if (!users.length) {
      return res.status(401).json({
        status: 401,
        message: "Invalid credentials"
      });
    }

    const user = users[0];

    /* ===============================
       PASSWORD VERIFY
    ================================ */
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        status: 401,
        message: "Invalid credentials"
      });
    }

    /* ===============================
       VERIFY ACCOUNT
    ================================ */
    if (!user.is_verified) {
      return res.status(403).json({
        status: 403,
        message: "Account not verified"
      });
    }

    /* ===============================
       FETCH ROLE PERMISSIONS
    ================================ */
    const [permissions] = await DB.execute(
      `
      SELECT module_name, can_view, can_create, can_edit, can_delete
      FROM role_permissions
      WHERE role_id = ?
      `,
      [user.role_id]
    );

    /* ===============================
       GENERATE TOKEN
    ================================ */
    const token = jwt.sign(
      {
        userId: user.recruit_id,
        comId: user.com_id,
        roleId: user.role_id
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    /* ===============================
       SUCCESS RESPONSE
    ================================ */
    return res.json({
      status: 200,
      message: "Login successful",
      token,
      data: {
        user: {
          id: user.recruit_id,
          name: user.name,
          email: user.email
        },
        company: {
          id: user.com_id,
          name: user.com_name
        },
        role: {
          id: user.role_id,
          name: user.role_name
        },
        permissions
      }
    });

  } catch (error) {
    console.error("Company Login Error:", error);
    return res.status(500).json({
      status: 500,
      message: "Internal server error",
      error: error.message
    });
  }
};

module.exports = { companyLogin };
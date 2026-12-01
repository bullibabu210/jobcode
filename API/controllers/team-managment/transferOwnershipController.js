const DB = require('../../config/db');

const transferOwnership = async (req, res) => {
  try {

    const currentAdminId = req.user?.recruit_id;
    const companyId = req.user?.com_id;

    const { new_admin_id } = req.body;

    if (!new_admin_id) {
      return res.status(400).json({
        status: 400,
        message: 'New admin id is required'
      });
    }

    /* ===============================
       Verify Current User Is Admin
    =============================== */

    const [[currentAdmin]] = await DB.execute(
      `
      SELECT recruit_id, role_id
      FROM recruit_login
      WHERE recruit_id = ?
      `,
      [currentAdminId]
    );

    if (!currentAdmin) {
      return res.status(404).json({
        status: 404,
        message: 'Current admin not found'
      });
    }

    if (currentAdmin.role_id !== 1) {
      return res.status(403).json({
        status: 403,
        message: 'Only company admin can transfer ownership'
      });
    }

    /* ===============================
       Verify Selected Recruiter
    =============================== */

    const [[newAdmin]] = await DB.execute(
      `
      SELECT
        recruit_id,
        com_id,
        role_id,
        name,
        email
      FROM recruit_login
      WHERE recruit_id = ?
      `,
      [new_admin_id]
    );

    if (!newAdmin) {
      return res.status(404).json({
        status: 404,
        message: 'Selected recruiter not found'
      });
    }

    /* ===============================
       Same Company Validation
    =============================== */

    if (Number(newAdmin.com_id) !== Number(companyId)) {
      return res.status(400).json({
        status: 400,
        message: 'Recruiter does not belong to your company'
      });
    }

    /* ===============================
       Only Recruiter Can Become Admin
    =============================== */

    if (Number(newAdmin.role_id) !== 2) {
      return res.status(400).json({
        status: 400,
        message: 'Only recruiter can become company admin'
      });
    }

    /* ===============================
       Transfer Ownership
    =============================== */

    // Current Admin -> Recruiter
    await DB.execute(
      `
      UPDATE recruit_login
      SET role_id = 2
      WHERE recruit_id = ?
      `,
      [currentAdminId]
    );

    // Recruiter -> Admin
    await DB.execute(
      `
      UPDATE recruit_login
      SET role_id = 1
      WHERE recruit_id = ?
      `,
      [new_admin_id]
    );

    /* ===============================
       Success Response
    =============================== */

    return res.status(200).json({
      status: 200,
      success: true,
      message: `${newAdmin.name} is now Company Admin`
    });

  } catch (error) {

    console.error('Transfer Ownership Error:', error);

    return res.status(500).json({
      status: 500,
      message: 'Failed to transfer ownership'
    });

  }
};

module.exports = {
  transferOwnership
};
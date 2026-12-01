const DB = require('../../config/db');

const getAddedCompany = async (req, res) => {
  try {
    const recruiter_id = req.user.recruit_id; // who logged in
    const com_id = req.user.com_id; // company identity

    /* ===============================
       VALIDATION
    =============================== */

    if (!recruiter_id) {
      return res.status(400).json({
        status: 400,
        message: 'Recruiter ID missing.'
      });
    }

    if (!com_id) {
      return res.status(400).json({
        status: 400,
        message: 'Company ID missing.'
      });
    }

    /* ===============================
       GET COMPANY DETAILS
       Use com_id for company-level access
    =============================== */

    const [result] = await DB.execute(
      `
      SELECT
        id,
        com_name,
        com_website,
        com_email,
        com_phone,
        com_location,
        com_since,
        com_cat,
        com_size,
        com_des,
        com_video,
        com_facebook,
        com_x,
        com_linked,
        com_instaram,
        logo_company,
        recruiter_id,
        com_id,
        created_at
      FROM add_company
      WHERE com_id = ?
      ORDER BY id DESC
      `,
      [com_id]
    );

    /* ===============================
       NO DATA FOUND
    =============================== */

    if (result.length === 0) {
      return res.status(200).json({
        status: 200,
        message: 'No companies found.',
        result: []
      });
    }

    /* ===============================
       SUCCESS RESPONSE
    =============================== */

    return res.status(200).json({
      status: 200,
      message: 'Company details fetched successfully.',
      result
    });

  } catch (error) {
    console.error('Database error:', error);

    return res.status(500).json({
      status: 500,
      message: 'Database error occurred.',
      error: error.message
    });
  }
};

module.exports = { getAddedCompany };
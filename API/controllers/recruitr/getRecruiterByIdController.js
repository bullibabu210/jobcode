const DB = require('../../config/db');

const getRecruiterById = async (req, res) => {
  try {

    const {recruit_id } = req.query;

    const [[recruiter]] = await DB.execute(
      `
      SELECT
        recruit_id,
        name,
        email,
        role_id,
        account_type,
        company_domain,
        com_id,
        is_verified,
        created_at
      FROM recruit_login
      WHERE recruit_id = ?
      `,
      [recruit_id]
    );

    if (!recruiter) {
      return res.status(404).json({
        status: 404,
        message: 'Recruiter not found'
      });
    }

    return res.status(200).json({
      status: 200,
      success: true,
      data: recruiter
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      status: 500,
      message: 'Failed to fetch recruiter'
    });
  }
};

module.exports.getRecruiterById = getRecruiterById;
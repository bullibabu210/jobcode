const DB = require('../../config/db');

const getCompanyRecruiters = async (req, res) => {
  try {

   
    const com_id =req.user?.com_id;

    if (!com_id) {
      return res.status(400).json({
        status: 400,
        message: 'Company ID Not Found'
      });
    }

    const [recruiters] = await DB.execute(
      `
      SELECT
          recruit_id,
          name,
          email,
          role_id,
          created_at
      FROM recruit_login
      WHERE com_id = ?
      AND role_id = 2
      ORDER BY created_at DESC
      `,
      [com_id]
    );

    return res.status(200).json({
      status: 200,
      success: true,
      total_recruiters: recruiters.length,
      data: recruiters
    });

  } catch (error) {

    console.error('Get Recruiters Error:', error);

    return res.status(500).json({
      status: 500,
      message: 'Failed to fetch recruiters'
    });

  }
};

module.exports = { getCompanyRecruiters };
const DB = require('../../config/db');

const getAddedCompany = async (req, res) => {

  try {
   

    const [result] = await DB.execute(`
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
      ORDER BY id DESC
    `);

    return res.status(200).json({
      status: 200,
      message: result.length
        ? 'All companies fetched successfully.'
        : 'No companies found.',
      result
    });

  } catch (error) {
    console.error('getAddedCompany error:', error);

    return res.status(500).json({
      status: 500,
      message: 'Database error occurred.'
    });
  }
};

module.exports = { getAddedCompany };
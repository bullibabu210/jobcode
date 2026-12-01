
const DB = require('../../config/db');

const jobDetailsbyID = async (req, res) => {
  try {
    const jobId = req.params?.jobId || req.query?.jobId;

    if (!jobId || !/^\d+$/.test(String(jobId))) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: 'A valid Job ID is required.'
      });
    }

    const [result] = await DB.execute(
      `
      SELECT
        pj.*,
        ac.id AS company_table_id,
        ac.com_id AS company_com_id,
        ac.com_name,
        ac.com_website,
        ac.com_email,
        ac.com_phone,
        ac.com_location,
        ac.com_since,
        ac.com_cat,
        ac.com_size,
        ac.com_des,
        ac.com_video,
        ac.com_facebook,
        ac.com_x,
        ac.com_linked,
        ac.com_instaram,
        ac.logo_company
      FROM post_job pj
      LEFT JOIN add_company ac
        ON ac.com_id = pj.com_id
      WHERE pj.job_id = ?
      LIMIT 1
      `,
      [Number(jobId)]
    );

    if (!result.length) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: 'No job found with the given ID.'
      });
    }

    return res.status(200).json({
      status: 200,
      success: true,
      message: 'Job details fetched successfully.',
      result: result[0]
    });

  } catch (error) {
    console.error('jobDetailsbyID error:', error);

    return res.status(500).json({
      status: 500,
      success: false,
      message: 'Database error occurred.',
      error: process.env.NODE_ENV === 'development'
        ? error.message
        : undefined
    });
  }
};

module.exports = { jobDetailsbyID };

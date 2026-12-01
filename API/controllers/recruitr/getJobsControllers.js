const DB = require('../../config/db');

const jobDetailsGet = async (req, res, next) => {
  try {
    const [result] = await DB.execute(`
      SELECT 
          pj.job_id,
          pj.job_title,
          pj.job_location,
          pj.job_type,
          pj.job_skill,
          pj.job_category,
          pj.company,
          pj.last_date,
          pj.job_Qual,
          pj.job_level,
          pj.job_expMin,
          pj.job_expMax,
          pj.Salary_type,
          pj.min_salary,
          pj.max_salary,
          pj.job_des,
          pj.created_at,
        ac.logo_company, 
        ac.com_name
    FROM 
        post_job pj
    JOIN 
        add_company ac ON pj.company = ac.id;

    `);

       // Get total job count
    const [[countResult]] = await DB.execute(`
      SELECT COUNT(*) AS totalCount
      FROM post_job
    `);


    return res.status(200).json({
      status: 200,
      message: 'All job details fetched successfully.',
      totalCount: countResult.totalCount,
      result,
    });
  } catch (error) {
    console.error('jobDetailsGet error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Database error occurred.',
      error: error.message,
    });
  }
};

module.exports = { jobDetailsGet };

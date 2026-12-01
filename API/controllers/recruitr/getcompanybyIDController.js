const DB = require('../../config/db');

const getCompanyDetailsById = async (req, res) => {
  try {
    // Read the primary key from the URL.
    // Example: GET /company-details/2
    const companyId = req.params.companyId || req.query.companyId;

    // Validate company ID
    if (
      companyId === undefined ||
      companyId === null ||
      !/^\d+$/.test(String(companyId)) ||
      Number(companyId) <= 0
    ) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: 'Valid company ID is required.'
      });
    }

    // 1. Fetch company details using add_company.id
    const [companyRows] = await DB.execute(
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
      WHERE id = ?
      LIMIT 1
      `,
      [Number(companyId)]
    );

    // 2. Return 404 if company does not exist
    if (companyRows.length === 0) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: 'Company not found.'
      });
    }

    const company = companyRows[0];

    // 3. Fetch jobs using the company's com_id
    const [jobRows] = await DB.execute(
      `
      SELECT
        job_id,
        job_title,
        job_location,
        job_type,
        job_skill,
        job_category,
        company,
        last_date,
        job_Qual,
        job_level,
        job_expMin,
        job_expMax,
        Salary_type,
        min_salary,
        max_salary,
        job_des,
        recruiter_id,
        com_id
      FROM post_job
      WHERE com_id = ?
      ORDER BY job_id DESC
      `,
      [company.com_id]
    );

    // 4. Return company and its posted jobs
    return res.status(200).json({
      status: 200,
      success: true,
      message: 'Company details and jobs fetched successfully.',
      result: {
        company: company,
        jobs: jobRows,
        totalJobs: jobRows.length
      }
    });

  } catch (error) {
    console.error('getCompanyDetailsById error:', error);

    return res.status(500).json({
      status: 500,
      success: false,
      message: 'Database error occurred.'
    });
  }
};

module.exports = {
  getCompanyDetailsById
};
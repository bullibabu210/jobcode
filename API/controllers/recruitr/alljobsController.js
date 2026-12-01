const DB = require('../../config/db');

const searchJobs = async (req, res) => {

  try {

    const {
      keyword,
      location,
      experience,
      job_type,
      job_category,
      min_salary,
      max_salary,
      job_level,
      company,
      date_posted,

      page = 1,
      limit = 20
    } = req.query;


    // =====================================================
    // PAGINATION
    // =====================================================

    const pageNumber = Math.max(Number(page) || 1, 1);
    const limitNumber = Math.min(
      Math.max(Number(limit) || 20, 1),
      100
    );

    const offset = (pageNumber - 1) * limitNumber;


    // =====================================================
    // BUILD WHERE CONDITIONS
    // =====================================================

    const conditions = [];
    const params = [];


    // =====================================================
    // KEYWORD
    // Search:
    // job title
    // skills
    // category
    // company name
    // =====================================================

    if (keyword && keyword.trim()) {

      conditions.push(`
        (
          pj.job_title LIKE ?
          OR pj.job_skill LIKE ?
          OR pj.job_category LIKE ?
          OR ac.com_name LIKE ?
        )
      `);

      const searchKeyword = `%${keyword.trim()}%`;

      params.push(
        searchKeyword,
        searchKeyword,
        searchKeyword,
        searchKeyword
      );
    }


    // =====================================================
    // LOCATION
    // =====================================================

    if (location && location.trim()) {

      conditions.push(`
        pj.job_location LIKE ?
      `);

      params.push(
        `%${location.trim()}%`
      );
    }


    // =====================================================
    // JOB TYPE
    // =====================================================

    if (job_type && job_type.trim()) {

      conditions.push(`
        pj.job_type = ?
      `);

      params.push(job_type.trim());
    }


    // =====================================================
    // JOB CATEGORY
    // =====================================================

    if (job_category && job_category.trim()) {

      conditions.push(`
        pj.job_category = ?
      `);

      params.push(job_category.trim());
    }


    // =====================================================
    // JOB LEVEL
    // =====================================================

    if (job_level && job_level.trim()) {

      conditions.push(`
        pj.job_level = ?
      `);

      params.push(job_level.trim());
    }


    // =====================================================
    // COMPANY
    // =====================================================

    if (company && company.trim()) {

      conditions.push(`
        ac.com_name LIKE ?
      `);

      params.push(
        `%${company.trim()}%`
      );
    }


    // =====================================================
    // EXPERIENCE
    //
    // Example:
    // experience=3-5
    // =====================================================

    if (experience && experience !== 'fresher') {

      const experienceParts =
        experience.split('-');

      if (
        experienceParts.length === 2 &&
        !isNaN(experienceParts[0]) &&
        !isNaN(experienceParts[1])
      ) {

        const expMin =
          Number(experienceParts[0]);

        const expMax =
          Number(experienceParts[1]);

        conditions.push(`
          CAST(pj.job_expMin AS UNSIGNED) <= ?
          AND pj.job_expMax >= ?
        `);

        params.push(
          expMax,
          expMin
        );
      }

    }


    // =====================================================
    // FRESHER
    // =====================================================

    if (experience === 'fresher') {

      conditions.push(`
        (
          pj.job_expMin = '0'
          OR pj.job_expMin = '0.0'
        )
      `);
    }


    // =====================================================
    // SALARY
    // =====================================================

    if (
      min_salary !== undefined &&
      min_salary !== '' &&
      !isNaN(min_salary)
    ) {

      conditions.push(`
        pj.max_salary >= ?
      `);

      params.push(
        Number(min_salary)
      );
    }


    if (
      max_salary !== undefined &&
      max_salary !== '' &&
      !isNaN(max_salary)
    ) {

      conditions.push(`
        pj.min_salary <= ?
      `);

      params.push(
        Number(max_salary)
      );
    }


    // =====================================================
    // DATE POSTED
    // =====================================================

    if (date_posted) {

      switch (date_posted) {

        case 'today':

          conditions.push(`
            DATE(pj.created_at) = CURDATE()
          `);

          break;


        case '3days':

          conditions.push(`
            pj.created_at >= DATE_SUB(
              NOW(),
              INTERVAL 3 DAY
            )
          `);

          break;


        case '7days':

          conditions.push(`
            pj.created_at >= DATE_SUB(
              NOW(),
              INTERVAL 7 DAY
            )
          `);

          break;


        case '30days':

          conditions.push(`
            pj.created_at >= DATE_SUB(
              NOW(),
              INTERVAL 30 DAY
            )
          `);

          break;
      }
    }


    // =====================================================
    // WHERE
    // =====================================================

    const whereClause =
      conditions.length > 0
        ? `WHERE ${conditions.join(' AND ')}`
        : '';


    // =====================================================
    // GET JOBS
    // =====================================================

    const [result] = await DB.execute(
      `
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

      FROM post_job pj

      LEFT JOIN add_company ac
        ON pj.company = ac.id

      ${whereClause}

      ORDER BY pj.created_at DESC

      LIMIT ${limitNumber}
      OFFSET ${offset}
      `,
      params
    );


    // =====================================================
    // TOTAL COUNT
    // =====================================================

    const [[countResult]] = await DB.execute(
      `
      SELECT COUNT(*) AS totalCount

      FROM post_job pj

      LEFT JOIN add_company ac
        ON pj.company = ac.id

      ${whereClause}
      `,
      params
    );


    // =====================================================
    // RESPONSE
    // =====================================================

    return res.status(200).json({

      status: 200,

      message:
        'Jobs fetched successfully.',

      totalCount:
        Number(countResult.totalCount),

      currentPage:
        pageNumber,

      limit:
        limitNumber,

      totalPages:
        Math.ceil(
          Number(countResult.totalCount) /
          limitNumber
        ),

      result

    });


  } catch (error) {

    console.error(
      'searchJobs error:',
      error
    );

    return res.status(500).json({

      status: 500,

      message:
        'Database error occurred.',

      error: error.message

    });

  }

};


module.exports = {
  searchJobs
};
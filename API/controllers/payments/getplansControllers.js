
const DB = require('../../config/db');

const getActivePlan = async (req, res) => {
  try {
    const { com_id } = req.user;

    if (!com_id) {
      return res.status(400).json({
        status: 400,
        message: 'Company ID missing in token.'
      });
    }

    const [result] = await DB.execute(
      `
      SELECT
        cp.id AS company_plan_id,
        cp.com_id,
        cp.plan_id,
        p.plan_name,
        p.plan_type,
        p.price,
        cp.start_date,
        cp.end_date,
        cp.is_active,

        pay.amount,
        inv.invoice_number,

        p.job_post_limit,
        p.resume_views,
        p.resume_download_limit,
        p.shortlist_limit,
        p.ai_match_enabled,
        p.ai_match_type,
        p.ai_match_limit,
        p.recruiter_limit

      FROM company_plans cp

      INNER JOIN plans p
        ON p.plan_id = cp.plan_id

      LEFT JOIN payments pay
        ON pay.id = (
          SELECT p2.id
          FROM payments p2
          INNER JOIN recruit_login rl
            ON rl.recruit_id = p2.recruit_id
          WHERE rl.com_id = cp.com_id
            AND p2.plan_id = cp.plan_id
            AND p2.status = 'SUCCESS'
            AND p2.payment_for = 'plan'
          ORDER BY p2.id DESC
          LIMIT 1
        )

      LEFT JOIN invoices inv
        ON inv.payment_id = pay.payment_id

      WHERE cp.com_id = ?
        AND cp.is_active = 1
        AND cp.start_date <= CURDATE()
        AND cp.end_date >= CURDATE()

      ORDER BY cp.start_date DESC, cp.id DESC
      LIMIT 1
      `,
      [com_id]
    );

    if (result.length === 0) {
      return res.status(200).json({
        status: 200,
        message: 'No active company plan found',
        result: null
      });
    }

    return res.status(200).json({
      status: 200,
      message: 'Active company plan fetched successfully',
      result: result[0]
    });

  } catch (error) {
    console.error('Get active company plan error:', error);

    return res.status(500).json({
      status: 500,
      message: 'Database error occurred.',
      error: error.message
    });
  }
};

module.exports = { getActivePlan };

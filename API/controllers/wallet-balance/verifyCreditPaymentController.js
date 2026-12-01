const DB = require('../../config/db');

const verifyCreditPayment = async (req, res) => {
  let connection;

  try {
    const recruiter_id = req.user?.id;
    const { order_id, payment_id, signature } = req.body;

    if (!recruiter_id) {
      return res.status(401).json({
        status: 401,
        message: 'Unauthorized'
      });
    }

    if (!order_id || !payment_id || !signature) {
      return res.status(400).json({
        status: 400,
        message: 'order_id, payment_id and signature are required'
      });
    }

    // ✅ get single DB connection
    connection = await DB.getConnection();

    // 🔹 Fetch payment + package details
    const [[payment]] = await connection.execute(
      `
      SELECT p.id, p.status, c.points, c.bonus_points
      FROM payments p
      JOIN credit_packages c ON c.id = p.reference_id
      WHERE p.order_id = ?
        AND p.recruit_id = ?
        AND p.payment_for = 'credits'
      `,
      [order_id, recruiter_id]
    );

    if (!payment) {
      return res.status(404).json({
        status: 404,
        message: 'Payment record not found'
      });
    }

    if (payment.status === 'SUCCESS') {
      return res.status(409).json({
        status: 409,
        message: 'Payment already verified'
      });
    }

    const totalCredits = payment.points + payment.bonus_points;

    // ✅ begin transaction
    await connection.beginTransaction();

    await connection.execute(
      `
      UPDATE payments
      SET payment_id = ?, status = 'SUCCESS'
      WHERE order_id = ?
      `,
      [payment_id, order_id]
    );

    await connection.execute(
      `
      INSERT IGNORE INTO recruiter_wallet (recruiter_id, points)
      VALUES (?, 0)
      `,
      [recruiter_id]
    );

    await connection.execute(
      `
      UPDATE recruiter_wallet
      SET points = points + ?
      WHERE recruiter_id = ?
      `,
      [totalCredits, recruiter_id]
    );

    await connection.execute(
      `
      INSERT INTO wallet_transactions
        (recruiter_id, points, type, source, description)
      VALUES
        (?, ?, 'credit', 'purchase', 'Credit purchase')
      `,
      [recruiter_id, totalCredits]
    );

    // ✅ commit
    await connection.commit();

    return res.status(200).json({
      status: 200,
      success: true,
      message: 'Credits added successfully',
      data: {
        total_credits_added: totalCredits
      }
    });

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error('Payment verification error:', error);

    return res.status(500).json({
      status: 500,
      message: 'Failed to verify credit payment',
      error: error.message
    });

  } finally {
    if (connection) connection.release();
  }
};

module.exports = { verifyCreditPayment };

const DB = require('../../config/db');

const getWallet = async (req, res) => {
  try {
    const recruiter_id = req.user?.id;

    // 🔐 Auth check
    if (!recruiter_id) {
      return res.status(401).json({
        status: 401,
        message: 'Unauthorized'
      });
    }

    // 🔹 Fetch wallet
    const [rows] = await DB.execute(
      `
      SELECT points, updated_at
      FROM recruiter_wallet
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    // If wallet not created yet
    const walletPoints = rows.length ? Number(rows[0].points) : 0;
    const updatedAt = rows.length ? rows[0].updated_at : null;

    // 🟢 RESPONSE
    return res.status(200).json({
      status: 200,
      success: true,
      message: 'Wallet fetched successfully',
      data: {
        recruiter_id,
        points: walletPoints,
        last_updated: updatedAt
      }
    });

  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Database error occurred',
      error: error.message
    });
  }
};

module.exports = { getWallet };

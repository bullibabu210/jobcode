const DB = require('../../config/db');

const getCreditPackages = async (req, res) => {
  try {
    // 🔹 Fetch active credit packages
    const [packages] = await DB.execute(
      `
      SELECT
        id AS package_id,
        points,
        bonus_points,
        price
      FROM credit_packages
      WHERE status = 1
      ORDER BY points ASC
      `
    );

    if (!packages.length) {
      return res.status(404).json({
        status: 404,
        message: 'No credit packages found'
      });
    }

    // 🟢 RESPONSE
    return res.status(200).json({
      status: 200,
      success: true,
      message: 'Credit packages fetched successfully',
      data: packages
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

module.exports = { getCreditPackages };

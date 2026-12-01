const DB = require('../../config/db');
const razorpay = require('../../config/razorpay');

const GST_PERCENT = 18;

const createCreditOrder = async (req, res) => {
  try {
    const recruiter_id = req.user?.id;
    const { package_id } = req.body;

    // Auth check
    if (!recruiter_id) {
      return res.status(401).json({
        status: 401,
        message: 'Unauthorized'
      });
    }

    // Validation
    if (!package_id) {
      return res.status(400).json({
        status: 400,
        message: 'package_id is required'
      });
    }

    // Fetch credit package
    const [[pkg]] = await DB.execute(
      `
      SELECT id, points, bonus_points, price
      FROM credit_packages
      WHERE id = ? AND status = 1
      `,
      [package_id]
    );

    if (!pkg) {
      return res.status(404).json({
        status: 404,
        message: 'Invalid or inactive credit package'
      });
    }

    // GST calculation
    const base_amount = Number(pkg.price);
    const gst_amount = (base_amount * GST_PERCENT) / 100;
    const final_payable = base_amount + gst_amount;

    // Create Razorpay order (IN PAISE)
    const order = await razorpay.orders.create({
      amount: Math.round(final_payable * 100),
      currency: 'INR',
      receipt: `credits_${recruiter_id}_${Date.now()}`
    });

    // Save payment record
   await DB.execute(
  `
  INSERT INTO payments
    (recruit_id, payment_for, reference_id, order_id,
     base_amount, gst_amount, amount, status)
  VALUES
    (?, 'credits', ?, ?, ?, ?, ?, 'PENDING')
  `,
  [
    recruiter_id,
    pkg.id,
    order.id,
    base_amount,   // ✅ before GST
    gst_amount,    // ✅ GST only
    final_payable  // ✅ base + GST
  ]
);


    // RESPONSE
    return res.status(200).json({
      status: 200,
      success: true,
      message: 'Credit order created successfully',
      data: {
        order_id: order.id,
        currency: order.currency,
        base_amount,
        gst_percent: GST_PERCENT,
        gst_amount,
        final_payable,

        package_id: pkg.id,
        points: pkg.points,
        bonus_points: pkg.bonus_points,
        total_points: pkg.points + pkg.bonus_points
      }
    });

  } catch (error) {
    console.error('Database / Razorpay error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Failed to create credit order',
      error: error.message
    });
  }
};

module.exports = { createCreditOrder };

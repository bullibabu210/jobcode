
const razorpay = require("../../config/razorpay");
const DB = require("../../config/db");

const GST_PERCENT = 18;

const paymentsDetails = async (req, res) => {
  try {
    const { plan_id } = req.body;

    // Use authenticated company identity
    const com_id = req.user?.com_id;
    const recruit_id = req.user?.recruit_id;

    if (!com_id || !recruit_id || !plan_id) {
      return res.status(400).json({
        success: false,
        message: "Company ID, Recruiter ID and Plan ID are required"
      });
    }

    // 1. Fetch plan
    const [[plan]] = await DB.query(
      `SELECT plan_id, plan_name, price, duration_days,
              offer_price, offer_start, offer_end
       FROM plans
       WHERE plan_id = ?
       LIMIT 1`,
      [plan_id]
    );

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Plan not found"
      });
    }

    // 2. FREE TRIAL FLOW — no Razorpay payment
    if (plan.plan_name === "Free Trial") {

      // Prevent another trial for this company
      const [[previousTrial]] = await DB.query(
        `SELECT id
         FROM company_plans
         WHERE com_id = ?
           AND plan_id = ?
         LIMIT 1`,
        [com_id, plan.plan_id]
      );

      if (previousTrial) {
        return res.status(400).json({
          success: false,
          message: "This company has already used its free trial."
        });
      }

      // Prevent trial activation when a current company plan exists
      const [[activePlan]] = await DB.query(
        `SELECT id
         FROM company_plans
         WHERE com_id = ?
           AND is_active = 1
           AND start_date <= CURDATE()
           AND end_date >= CURDATE()
         LIMIT 1`,
        [com_id]
      );

      if (activePlan) {
        return res.status(400).json({
          success: false,
          message: "Your company already has an active plan."
        });
      }

      // Activate trial for the configured duration (14 days)
      await DB.query(
        `INSERT INTO company_plans
         (com_id, plan_id, start_date, end_date, is_active)
         VALUES (?, ?, CURDATE(),
                 DATE_ADD(CURDATE(), INTERVAL ? DAY), 1)`,
        [com_id, plan.plan_id, Number(plan.duration_days)]
      );

      return res.status(200).json({
        success: true,
        is_free_trial: true,
        message: "Free Trial activated successfully.",
        result: {
          com_id,
          plan_id: plan.plan_id,
          plan_name: plan.plan_name,
          amount: 0,
          duration_days: Number(plan.duration_days)
        },
        invoice_message:
          "Trial confirmation document can be generated separately."
      });
    }

    // 3. PAID PLAN FLOW
    const [[activePlan]] = await DB.query(
      `SELECT plan_id, end_date
       FROM company_plans
       WHERE com_id = ?
         AND is_active = 1
         AND start_date <= CURDATE()
         AND end_date >= CURDATE()
       LIMIT 1`,
      [com_id]
    );

    if (activePlan) {
      return res.status(400).json({
        success: false,
        message:
          `Your company already has an active plan until ${activePlan.end_date}.`
      });
    }

    // 4. Calculate price
    let basePrice = Number(plan.price);
    const today = new Date();

    if (plan.offer_price && plan.offer_start && plan.offer_end) {
      const offerStart = new Date(plan.offer_start);
      const offerEnd = new Date(plan.offer_end);

      if (today >= offerStart && today <= offerEnd) {
        basePrice = Number(plan.offer_price);
      }
    }

    if (!Number.isFinite(basePrice) || basePrice <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid price for paid plan."
      });
    }

    // 5. Calculate GST
    const gstAmount = +(basePrice * GST_PERCENT / 100).toFixed(2);
    const finalAmount = +(basePrice + gstAmount).toFixed(2);

    // 6. Create Razorpay order
    const order = await razorpay.orders.create({
      amount: Math.round(finalAmount * 100),
      currency: "INR",
      receipt: `rcpt_${Date.now()}`
    });

    // 7. Save pending payment
    await DB.query(
      `INSERT INTO payments
       (recruit_id, plan_id, order_id, base_amount,
        gst_amount, gst_percent, amount, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'PENDING')`,
      [
        recruit_id,
        plan.plan_id,
        order.id,
        basePrice,
        gstAmount,
        GST_PERCENT,
        finalAmount
      ]
    );

    return res.status(200).json({
      success: true,
      is_free_trial: false,
      message: "Payment order created",
      order,
      price_breakup: {
        basePrice,
        gstAmount,
        gstPercent: GST_PERCENT,
        finalAmount
      }
    });

  } catch (error) {
    console.error("Payment details error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process subscription request"
    });
  }
};

module.exports = { paymentsDetails }

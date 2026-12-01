const crypto = require("crypto");
const razorpay = require("../../config/razorpay");
const DB = require("../../config/db");
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const recruiter_id = req.user?.recruit_id;
   

    /* ===============================
       1️⃣ Verify Razorpay Signature
    =============================== */
    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      await DB.query(
        `UPDATE payments SET status='FAILED' WHERE order_id=?`,
        [razorpay_order_id]
      );

      return res.status(400).json({
        success: false,
        message: "Payment verification failed"
      });
    }

  

    /* ===============================
       2️⃣ Fetch Payment From Razorpay
    =============================== */
    let payment = await razorpay.payments.fetch(razorpay_payment_id);

    if (payment.status !== "captured") {
      await razorpay.payments.capture(
        razorpay_payment_id,
        payment.amount
      );
      payment = await razorpay.payments.fetch(razorpay_payment_id);
    }

    /* ===============================
       3️⃣ Update Payment Table
    =============================== */
    await DB.query(
      `UPDATE payments
       SET payment_id=?, payment_method=?, status='SUCCESS'
       WHERE order_id=?`,
      [
        payment.id,
        payment.method || "unknown",
        razorpay_order_id
      ]
    );

    /* ===============================
       4️⃣ Get Payment Row Details
    =============================== */
    const [[paymentRow]] = await DB.query(
      `SELECT recruit_id, plan_id, base_amount, gst_amount, gst_percent, amount
       FROM payments
       WHERE order_id=?`,
      [razorpay_order_id]
    );

    if (!paymentRow) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found"
      });
    }

      /* ===============================
       6️⃣ Get Plan Duration
    =============================== */
    const [[plan]] = await DB.query(
      `SELECT duration_days
       FROM plans
       WHERE plan_id=?`,
      [paymentRow.plan_id]
    );

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Plan not found"
      });
    }


     /* ===============================
       7️⃣ Get Company ID From Recruiter
    =============================== */
  const [[recruiter]] = await DB.query(
`
SELECT com_id
FROM recruit_login
WHERE recruit_id=?
`,
[paymentRow.recruit_id]
);

if (!recruiter) {
  return res.status(404).json({
    success: false,
    message: "Recruiter not found"
  });
}

const com_id = recruiter.com_id;


const [[company]] = await DB.query(
`
SELECT
com_name,
com_email,
com_phone
FROM add_company
WHERE com_id = ?
`,
[com_id]
);

    /* ===============================
       5️⃣ Generate Invoice
    =============================== */
    const invoiceNumber = `INV-${new Date().getFullYear()}-${Date.now()}`



const invoiceFileName = `${invoiceNumber}.pdf`;

const invoicePath = path.join(
  __dirname,
  '../../uploads/invoices',
  invoiceFileName
);

if (!fs.existsSync(path.join(__dirname, '../../uploads/invoices'))) {
  fs.mkdirSync(
    path.join(__dirname, '../../uploads/invoices'),
    { recursive: true }
  );
}

await new Promise((resolve, reject) => {

  const doc = new PDFDocument({
    margin: 50
  });

  const stream = fs.createWriteStream(invoicePath);

  doc.pipe(stream);

  /* ==========================
     HEADER
  ========================== */

  doc
    .fontSize(24)
    .text('FINDLYJOB', {
      align: 'center'
    });

  doc
    .fontSize(11)
    .text('AI Recruitment & ATS Platform', {
      align: 'center'
    });

  doc.moveDown();

  doc.moveTo(50, 110)
     .lineTo(550, 110)
     .stroke();

  /* ==========================
     INVOICE INFO
  ========================== */

  doc.moveDown();

  doc.fontSize(16)
     .text('INVOICE');

  doc.moveDown(0.5);

  doc.fontSize(11);

  doc.text(`Invoice No : ${invoiceNumber}`);
  doc.text(`Invoice Date : ${new Date().toLocaleDateString()}`);
  doc.text(`Payment ID : ${razorpay_payment_id}`);
  doc.text(`Status : PAID`);

  doc.moveDown();

  /* ==========================
     BILL TO
  ========================== */

  doc.fontSize(14)
     .text('Bill To');

  doc.moveDown(0.5);

  doc.fontSize(11);

  doc.text(
    `Company : ${company?.com_name || 'N/A'}`
  );

  doc.text(
    `Recruiter : ${req.user?.name || 'Recruiter'}`
  );

  doc.text(
    `Email : ${req.user?.email || company?.com_email || ''}`
  );

  doc.moveDown();

  /* ==========================
     PLAN DETAILS
  ========================== */

  doc.fontSize(14)
     .text('Plan Details');

  doc.moveDown(0.5);

  doc.fontSize(11);

  doc.text(
    `Plan Name : ${plan.plan_name}`
  );

  doc.text(
    `Duration : ${plan.duration_days} Days`
  );

  doc.text(
    `Start Date : ${new Date().toLocaleDateString()}`
  );

  doc.text(
    `Expiry Date : ${new Date(
      Date.now() + (plan.duration_days * 86400000)
    ).toLocaleDateString()}`
  );

  doc.moveDown();

  /* ==========================
     PRICE TABLE
  ========================== */

  const tableTop = doc.y + 10;

  doc.rect(50, tableTop, 500, 25).stroke();

  doc.text('Description', 60, tableTop + 7);
  doc.text('Amount', 450, tableTop + 7);

  doc.rect(50, tableTop + 25, 500, 25).stroke();

  doc.text(
    'Base Amount',
    60,
    tableTop + 32
  );

  doc.text(
    `₹${paymentRow.base_amount}`,
    450,
    tableTop + 32
  );

  doc.rect(50, tableTop + 50, 500, 25).stroke();

  doc.text(
    `GST (${paymentRow.gst_percent}%)`,
    60,
    tableTop + 57
  );

  doc.text(
    `₹${paymentRow.gst_amount}`,
    450,
    tableTop + 57
  );

  doc.rect(50, tableTop + 75, 500, 25).stroke();

  doc.font('Helvetica-Bold');

  doc.text(
    'TOTAL',
    60,
    tableTop + 82
  );

  doc.text(
    `₹${paymentRow.amount}`,
    450,
    tableTop + 82
  );

  doc.font('Helvetica');

  doc.moveDown(8);

  /* ==========================
     FOOTER
  ========================== */

  doc.moveDown();

  doc.text(
    'Thank you for choosing FindlyJob.',
    {
      align: 'center'
    }
  );

  doc.text(
    'AI Powered Recruitment Platform',
    {
      align: 'center'
    }
  );

  doc.moveDown();

  doc.text(
    'support@findlyjob.in',
    {
      align: 'center'
    }
  );

  doc.text(
    'www.findlyjob.in',
    {
      align: 'center'
    }
  );

  doc.end();

  stream.on('finish', resolve);
  stream.on('error', reject);

});

    await DB.query(
`
INSERT INTO invoices
(
  recruit_id,
  com_id,
  payment_id,
  invoice_number,
  base_amount,
  gst_amount,
  gst_percent,
  total_amount,
  invoice_date
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURDATE())
`,
[
  paymentRow.recruit_id,
  com_id,
  razorpay_payment_id,
  invoiceNumber,
  paymentRow.base_amount,
  paymentRow.gst_amount,
  paymentRow.gst_percent,
  paymentRow.amount
]
);



await DB.query(
`
UPDATE invoices
SET invoice_file = ?
WHERE invoice_number = ?
`,
[
`uploads/invoices/${invoiceFileName}`,
invoiceNumber
]
);

  

   
   

    /* ===============================
       8️⃣ Deactivate Old Company Plan
    =============================== */
    await DB.query(
      `
      UPDATE company_plans
      SET is_active = 0
      WHERE com_id = ?
      `,
      [com_id]
    );

    /* ===============================
       9️⃣ Activate New Company Plan
    =============================== */
    await DB.query(
      `
      INSERT INTO company_plans
      (com_id, plan_id, start_date, end_date, is_active)
      VALUES (
        ?,
        ?,
        CURDATE(),
        DATE_ADD(CURDATE(), INTERVAL ? DAY),
        1
      )
      `,
      [
        com_id,
        paymentRow.plan_id,
        plan.duration_days
      ]
    );

    /* ===============================
       ✅ Success Response
    =============================== */
    return res.json({
      success: true,
      message: "Payment successful and company plan activated"
    });

  } catch (error) {
    console.error("Verify error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = { verifyPayment };
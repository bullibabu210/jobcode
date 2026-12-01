const transporter = require('../config/mail');

const sendOtpMail = async (email, name, otp) => {
  try {

    await transporter.sendMail({
      from: `"FindlyJob" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Verify Your Email - FindlyJob",
      html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      </head>
      <body style="margin:0; padding:0; background-color:#f4f6f9; font-family:Arial, sans-serif;">
        
        <table width="100%" cellpadding="0" cellspacing="0" style="padding:30px 0;">
          <tr>
            <td align="center">

              <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
                
                <!-- Header -->
                <tr>
                  <td style="background:#1e293b; padding:20px; text-align:center;">
                    <h2 style="color:#ffffff; margin:0;">FindlyJob</h2>
                    <p style="color:#cbd5e1; margin:5px 0 0;">Smart Hiring Platform</p>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="padding:40px 30px; color:#333;">
                    
                    <h3 style="margin-top:0;">Hello ${name},</h3>

                    <p style="font-size:16px; line-height:1.6;">
                      Thank you for registering with <strong>FindlyJob</strong>.
                      Please use the OTP below to verify your email address.
                    </p>

                    <!-- OTP Box -->
                    <div style="
                      margin:30px 0;
                      padding:20px;
                      text-align:center;
                      background:#f1f5f9;
                      border-radius:6px;
                      border:1px dashed #94a3b8;
                    ">
                      <span style="
                        font-size:28px;
                        font-weight:bold;
                        letter-spacing:6px;
                        color:#2563eb;
                      ">
                        ${otp}
                      </span>
                    </div>

                    <p style="font-size:14px; color:#555;">
                      This OTP will expire in <strong>10 minutes</strong>.
                    </p>

                    <p style="font-size:14px; color:#555;">
                      If you did not request this, please ignore this email.
                    </p>

                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background:#f8fafc; padding:20px; text-align:center; font-size:12px; color:#64748b;">
                    © ${new Date().getFullYear()} FindlyJob. All rights reserved.<br/>
                    Need help? Contact us at 
                    <a href="mailto:support@findlyjob.com" style="color:#2563eb; text-decoration:none;">
                      support@findlyjob.com
                    </a>
                  </td>
                </tr>

              </table>

            </td>
          </tr>
        </table>

      </body>
      </html>
      `
    });

    return true;

  } catch (error) {
    console.error("OTP Email Error:", error);
    return false;
  }
};

module.exports = sendOtpMail;
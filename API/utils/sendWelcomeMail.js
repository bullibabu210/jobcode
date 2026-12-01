
const transporter = require('../config/mail');

const sendWelcomeMail = async (email, name, accountType) => {
  try {
    // Escape user-provided values before inserting them into HTML
    const escapeHtml = (value) =>
      String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[char]));

    const safeName = escapeHtml(name || 'Recruiter');
    const safeAccountType = escapeHtml(accountType || 'company');
    const year = new Date().getFullYear();

    const loginUrl = 'https://findlyjob.com/recruit-login';
    const websiteUrl = 'https://findlyjob.com';

    await transporter.sendMail({
      from: `"FindlyJob" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Welcome to FindlyJob — Start Hiring Smarter!',
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>Welcome to FindlyJob</title>
</head>

<body style="margin:0;padding:0;background:#eef2f9;
font-family:Arial,Helvetica,sans-serif;color:#111c3a;">

  <!-- Preheader -->
  <div style="display:none;font-size:1px;color:#eef2f9;
  line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    Welcome to FindlyJob! Discover talent with smarter AI-powered hiring.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
    border="0" style="background:#eef2f9;">
    <tr>
      <td align="center" style="padding:24px 10px;">

        <!-- Main Email Container -->
        <table role="presentation" width="680" cellpadding="0"
          cellspacing="0" border="0"
          style="width:100%;max-width:680px;background:#ffffff;
          border-radius:16px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="padding:27px 30px;border-bottom:1px solid #edf0f7;">
              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" border="0">
                <tr>
                  <td valign="middle">
                    <a href="${websiteUrl}"
                      style="text-decoration:none;font-size:27px;
                      font-weight:800;letter-spacing:-1px;color:#111c3a;">
                      Findly<span style="color:#ff7917;">Job</span>
                    </a>
                  </td>
                  <td align="right" valign="middle"
                    style="font-size:11px;line-height:1.8;color:#71809d;">
                    Smarter Hiring<br>
                    Better Matches
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero -->
          <tr>
            <td style="padding:32px 30px 22px;">
              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" border="0">
                <tr>
                  <td style="padding-bottom:15px;">
                    <span style="display:inline-block;background:#f0ebff;
                      color:#6045ef;padding:8px 13px;border-radius:8px;
                      font-size:11px;font-weight:bold;letter-spacing:2px;">
                      WELCOME ABOARD
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <h1 style="margin:0 0 14px;font-size:34px;
                      line-height:1.2;letter-spacing:-1px;color:#111c3a;">
                      Welcome to<br>
                      Findly<span style="color:#ff7917;">Job!</span>
                    </h1>

                    <p style="margin:0;font-size:15px;line-height:1.8;
                      color:#4d5d7a;">
                      Hi ${safeName},<br><br>
                      We're excited to have you join our recruiter community.
                      Discover talent, find relevant candidates, and make
                      recruitment simpler with FindlyJob's hiring tools.
                    </p>

                    <p style="margin:12px 0 0;font-size:13px;line-height:1.7;
                      color:#71809d;">
                      Account type:
                      <strong style="color:#344363;">
                        ${safeAccountType}
                      </strong>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- AI Search Preview -->
          <tr>
            <td style="padding:0 24px 25px;">
              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" border="0"
                style="background:#f5f3ff;border:1px solid #e5ddff;
                border-radius:12px;">
                <tr>
                  <td style="padding:20px;">
                    <p style="margin:0 0 14px;font-size:17px;
                      font-weight:bold;color:#25205a;">
                      ✨ AI Smart Search
                    </p>

                    <table role="presentation" width="100%" cellpadding="0"
                      cellspacing="0" border="0"
                      style="background:#ffffff;border:1px solid #e4e8f3;
                      border-radius:8px;">
                      <tr>
                        <td style="padding:13px;font-size:13px;
                          line-height:1.6;color:#687795;">
                          Find an Angular developer with 3–5 years'
                          experience, MySQL and REST API skills...
                        </td>
                      </tr>
                    </table>

                    <table role="presentation" width="100%" cellpadding="0"
                      cellspacing="0" border="0" style="margin-top:12px;">
                      <tr>
                        <td style="padding:10px;background:#ffffff;
                          border-radius:8px;border:1px solid #e7eaf4;">
                          <p style="margin:0;font-size:13px;
                            font-weight:bold;color:#202b49;">
                            Candidate matching
                          </p>
                          <p style="margin:6px 0 0;font-size:12px;
                            line-height:1.6;color:#66748f;">
                            Skills · Experience · Location · Role
                          </p>
                        </td>
                        <td width="10"></td>
                        <td width="100" align="center"
                          style="background:#ffffff;border-radius:8px;
                          border:1px solid #e7eaf4;padding:8px;">
                          <span style="font-size:24px;font-weight:bold;
                            color:#079b61;">92%</span>
                          <br>
                          <span style="font-size:10px;color:#07814f;">
                            Match score
                          </span>
                        </td>
                      </tr>
                    </table>

                    <p style="margin:12px 0 0;font-size:11px;
                      line-height:1.6;color:#78839c;">
                      Illustrative example of AI candidate matching.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Success Banner -->
          <tr>
            <td style="padding:0 24px 32px;">
              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" border="0"
                style="background:#ecfdf5;border:1px solid #a7f3d0;
                border-radius:10px;">
                <tr>
                  <td width="56" valign="middle"
                    style="padding:18px 0 18px 18px;">
                    <table role="presentation" cellpadding="0"
                      cellspacing="0" border="0">
                      <tr>
                        <td width="38" height="38" align="center"
                          valign="middle"
                          style="width:38px;height:38px;background:#079b61;
                          border-radius:50%;color:#ffffff;font-size:23px;
                          font-weight:bold;">
                          &#10003;
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td valign="middle" style="padding:18px;">
                    <p style="margin:0;color:#047857;font-size:15px;
                      font-weight:bold;line-height:1.6;">
                      Your recruiter account has been created successfully.
                    </p>
                    <p style="margin:5px 0 0;color:#356b5a;font-size:12px;
                      line-height:1.7;">
                      You can now explore FindlyJob and get started with
                      your hiring journey.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Features Heading -->
          <tr>
            <td style="padding:0 30px 20px;">
              <h2 style="margin:0 0 8px;font-size:23px;line-height:1.35;
                letter-spacing:-0.5px;color:#111c3a;">
                What you can do with FindlyJob
              </h2>
              <p style="margin:0;font-size:13px;line-height:1.7;
                color:#71809d;">
                Powerful hiring tools to help you find the right talent.
              </p>
            </td>
          </tr>

          <!-- Feature 1 -->
          <tr>
            <td style="padding:0 24px 12px;">
              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" border="0"
                style="border:1px solid #e4e8f4;border-radius:10px;">
                <tr>
                  <td width="62" valign="top" style="padding:17px 0 17px 17px;">
                    <table role="presentation" cellpadding="0"
                      cellspacing="0" border="0">
                      <tr>
                        <td width="44" height="44" align="center"
                          valign="middle"
                          style="width:44px;height:44px;background:#eee8ff;
                          border-radius:10px;color:#6546f5;font-size:22px;">
                          &#9906;
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td valign="middle" style="padding:17px;">
                    <p style="margin:0 0 6px;font-size:15px;
                      font-weight:bold;color:#17213c;">
                      AI Smart Search
                    </p>
                    <p style="margin:0;font-size:12px;line-height:1.8;
                      color:#66748f;">
                      Find candidates using natural-language searches,
                      relevant skills, experience, and job requirements.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Feature 2 -->
          <tr>
            <td style="padding:0 24px 12px;">
              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" border="0"
                style="border:1px solid #e4e8f4;border-radius:10px;">
                <tr>
                  <td width="62" valign="top" style="padding:17px 0 17px 17px;">
                    <table role="presentation" cellpadding="0"
                      cellspacing="0" border="0">
                      <tr>
                        <td width="44" height="44" align="center"
                          valign="middle"
                          style="width:44px;height:44px;background:#fff0e5;
                          border-radius:10px;color:#f47716;font-size:21px;">
                          &#9733;
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td valign="middle" style="padding:17px;">
                    <p style="margin:0 0 6px;font-size:15px;
                      font-weight:bold;color:#17213c;">
                      Intelligent Candidate Matching
                    </p>
                    <p style="margin:0;font-size:12px;line-height:1.8;
                      color:#66748f;">
                      Evaluate candidate relevance against your hiring
                      requirements and identify promising profiles.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Feature 3 -->
          <tr>
            <td style="padding:0 24px 28px;">
              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" border="0"
                style="border:1px solid #e4e8f4;border-radius:10px;">
                <tr>
                  <td width="62" valign="top" style="padding:17px 0 17px 17px;">
                    <table role="presentation" cellpadding="0"
                      cellspacing="0" border="0">
                      <tr>
                        <td width="44" height="44" align="center"
                          valign="middle"
                          style="width:44px;height:44px;background:#e5f0ff;
                          border-radius:10px;color:#2375ee;font-size:21px;">
                          &#9635;
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td valign="middle" style="padding:17px;">
                    <p style="margin:0 0 6px;font-size:15px;
                      font-weight:bold;color:#17213c;">
                      Simplified Hiring Management
                    </p>
                    <p style="margin:0;font-size:12px;line-height:1.8;
                      color:#66748f;">
                      Manage job postings, applications, and shortlisted
                      candidates in one place.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main CTA -->
          <tr>
            <td align="center" style="padding:0 24px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0"
                border="0">
                <tr>
                  <td align="center" bgcolor="#6546f5"
                    style="background:#6546f5;border-radius:8px;">
                    <a href="${loginUrl}"
                      style="display:inline-block;padding:16px 35px;
                      color:#ffffff;text-decoration:none;font-size:15px;
                      font-weight:bold;">
                      Explore FindlyJob &rarr;
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:13px 0 0;font-size:12px;line-height:1.7;
                color:#71809d;">
                Sign in to your account and start exploring today.
              </p>
            </td>
          </tr>

          <!-- Support -->
          <tr>
            <td style="padding:0 24px 28px;">
              <table role="presentation" width="100%" cellpadding="0"
                cellspacing="0" border="0"
                style="background:#f2f5ff;border-radius:10px;">
                <tr>
                  <td style="padding:18px;">
                    <p style="margin:0 0 5px;font-size:14px;
                      font-weight:bold;color:#202b49;">
                      Need Help?
                    </p>
                    <p style="margin:0;font-size:12px;line-height:1.7;
                      color:#66748f;">
                      Our team is here to help you get started.
                    </p>
                  </td>
                  <td align="right" valign="middle" style="padding:15px;">
                    <a href="mailto:support@findlyjob.com"
                      style="display:inline-block;padding:10px 13px;
                      border:1px solid #6546f5;border-radius:7px;
                      color:#6045ef;text-decoration:none;font-size:12px;
                      font-weight:bold;white-space:nowrap;">
                      Contact Support
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8f9fd;border-top:1px solid #edf0f7;
              padding:24px 20px;text-align:center;">
              <p style="margin:0 0 8px;font-size:22px;font-weight:bold;
                letter-spacing:-0.5px;color:#111c3a;">
                Findly<span style="color:#ff7917;">Job</span>
              </p>
              <p style="margin:0 0 12px;font-size:11px;line-height:1.7;
                color:#71809d;">
                Smarter Hiring. Better Matches. Stronger Teams.
              </p>
              <p style="margin:0 0 12px;font-size:12px;">
                <a href="${websiteUrl}"
                  style="color:#6045ef;text-decoration:none;">
                  www.findlyjob.com
                </a>
              </p>
              <p style="margin:0;font-size:11px;line-height:1.7;
                color:#8b95aa;">
                &copy; ${year} FindlyJob. All rights reserved.
              </p>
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
    console.error('Welcome Email Error:', error);
    return false;
  }
};

module.exports = sendWelcomeMail;

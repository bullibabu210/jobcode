
const DB = require('../../config/db');
const { activateCompanyTrial } = require('../../services/activateCompanyTrial');

const verifyRecruiterOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // 1. Validate request
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Email and OTP are required'
      });
    }

    // 2. Find recruiter
    const [recruiters] = await DB.execute(
      `SELECT recruit_id, email, com_id, role_id,
              is_verified, otp_code, otp_expires_at, status
       FROM recruit_login
       WHERE email = ?
       LIMIT 1`,
      [email.trim().toLowerCase()]
    );

    if (recruiters.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    const recruiter = recruiters[0];

    // 3. Check account status
    if (recruiter.status !== 'active') {
      return res.status(403).json({
        success: false,
        message: 'Your account is not active'
      });
    }

    // 4. Prevent repeated verification
    if (Number(recruiter.is_verified) === 1) {
      return res.status(200).json({
        success: true,
        message: 'Email is already verified'
      });
    }

    // 5. Validate OTP
    if (!recruiter.otp_code ||
        String(recruiter.otp_code) !== String(otp).trim()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP'
      });
    }

    // 6. Check OTP expiry
    if (
      !recruiter.otp_expires_at ||
      new Date(recruiter.otp_expires_at).getTime() <= Date.now()
    ) {
      return res.status(400).json({
        success: false,
        message: 'OTP has expired. Please request a new OTP.'
      });
    }

    // 7. Verify email and clear OTP
    await DB.execute(
      `UPDATE recruit_login
       SET is_verified = 1,
           otp_code = NULL,
           otp_expires_at = NULL,
           updated_at = CURRENT_TIMESTAMP
       WHERE recruit_id = ? AND is_verified = 0`,
      [recruiter.recruit_id]
    );

    // 8. Activate trial only for the company admin
    // Team-member join requests must not receive a separate trial.
    let trial = null;

    if (Number(recruiter.role_id) === 1 && recruiter.com_id) {
      try {
        trial = await activateCompanyTrial(recruiter.com_id);
      } catch (trialError) {
        console.error('Free Trial activation error:', trialError);

        // Email is already verified. Do not report verification failure.
        // Trial activation can be retried through a safe admin process.
        trial = {
          success: false,
          message: 'Email verified, but trial activation needs attention'
        };
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully',
      recruit_id: recruiter.recruit_id,
      com_id: recruiter.com_id,
      trial
    });

  } catch (error) {
    console.error('OTP verification error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to verify OTP'
    });
  }
};

module.exports = { verifyRecruiterOtp };

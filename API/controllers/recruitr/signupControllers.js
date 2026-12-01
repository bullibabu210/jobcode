
const { validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const DB = require('../../config/db');
const sendWelcomeMail = require('../../utils/sendWelcomeMail');
const { calculateRecruiterTrust } = require('../../services/recruiterTrustService');

const PUBLIC_EMAIL_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'icloud.com',
  'protonmail.com',
  'aol.com'
];

// Recruiter Signup
const recruitSignup = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 400,
        errors: errors.array()
      });
    }

    let { name, email, password, account_type } = req.body;

    email = email.toLowerCase().trim();

    if (!['company', 'consultancy'].includes(account_type)) {
      return res.status(400).json({
        status: 400,
        message: 'Invalid account type'
      });
    }

    // Validate email domain
    const emailDomain = email.split('@')[1];

    const DISPOSABLE_DOMAINS = [
      'mailinator.com',
      '10minutemail.com',
      'tempmail.com',
      'guerrillamail.com'
    ];

    if (DISPOSABLE_DOMAINS.includes(emailDomain)) {
      return res.status(400).json({
        status: 400,
        message: 'Disposable email not allowed'
      });
    }

    if (!emailDomain || PUBLIC_EMAIL_DOMAINS.includes(emailDomain)) {
      return res.status(400).json({
        status: 400,
        message: 'Please use your company email address'
      });
    }

    // Check whether email already exists
    const [existingEmail] = await DB.execute(
      `SELECT recruit_id
       FROM recruit_login
       WHERE email = ?`,
      [email]
    );

    if (existingEmail.length > 0) {
      return res.status(409).json({
        status: 409,
        message: 'Email already registered'
      });
    }

    // Check whether company domain already exists
    const [existingDomain] = await DB.execute(
      `SELECT recruit_id
       FROM recruit_login
       WHERE company_domain = ?
         AND role_id = 1
       LIMIT 1`,
      [emailDomain]
    );

    const hashedPassword = await bcrypt.hash(password, 10);

    // Company already exists: submit join request
    if (existingDomain.length > 0) {
      const [existingRequest] = await DB.execute(
        `SELECT id
         FROM company_join_requests
         WHERE email = ?`,
        [email]
      );

      if (existingRequest.length > 0) {
        return res.status(409).json({
          status: 409,
          message: 'Join request already submitted'
        });
      }

      await DB.execute(
        `INSERT INTO company_join_requests
         (name, email, password, company_domain)
         VALUES (?, ?, ?, ?)`,
        [name, email, hashedPassword, emailDomain]
      );

      return res.status(202).json({
        status: 202,
        type: 'join_request',
        message: 'Company already registered. Access request sent to admin.'
      });
    }

    // Create new company admin without OTP verification
    const [result] = await DB.execute(
      `INSERT INTO recruit_login
       (
         name,
         email,
         password,
         role_id,
         account_type,
         company_domain,
         is_verified,
         com_id,
         status,
         created_at,
         updated_at
       )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        name,
        email,
        hashedPassword,
        1,
        account_type,
        emailDomain,
        0,
        null,
        'active'
      ]
    );

    const recruitId = result.insertId;

    // Set company ID to the company admin's recruiter ID
    await DB.execute(
      `UPDATE recruit_login
       SET com_id = ?
       WHERE recruit_id = ?`,
      [recruitId, recruitId]
    );

    // Calculate recruiter trust
    await calculateRecruiterTrust({
      recruiterId: recruitId,
      email: email,
      website: '',
      jdText: ''
    });

    // Send welcome email
    await sendWelcomeMail(email, name, account_type);

    return res.status(200).json({
      status: 200,
      type: 'company_created',
      message: 'Company registered successfully.',
      recruit_id: recruitId
    });

  } catch (error) {
    console.error('Signup error:', error);

    return res.status(500).json({
      status: 500,
      message: 'Registration failed'
    });
  }
};

module.exports = { recruitSignup };

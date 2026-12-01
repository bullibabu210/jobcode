const multer = require('multer');
const path = require('path');
const DB = require('../../config/db');
const { calculateRecruiterTrust } = require('../../services/recruiterTrustService');

// Configure Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'logo_company') {
      cb(null, 'uploads/company/');
    } else {
      cb(new Error('Invalid field name'), false);
    }
  },

  filename: (req, file, cb) => {
    const uniqueSuffix =
      Date.now() + '-' + Math.round(Math.random() * 1e9);

    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter for image upload
const fileFilter = (req, file, cb) => {
  const imageTypes = [
    'image/jpeg',
    'image/png',
    'image/jpg',
    'image/svg+xml'
  ];

  if (
    file.fieldname === 'logo_company' &&
    imageTypes.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type for ' + file.fieldname), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024 // 2MB
  }
});

const CompanyAdd = async (req, res) => {
  upload.fields([
    { name: 'logo_company', maxCount: 1 }
  ])(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({
        status: 400,
        message: 'Multer error: ' + err.message
      });
    }

    if (err) {
      return res.status(500).json({
        status: 500,
        message: 'Upload error: ' + err.message
      });
    }

    try {
      const {
        com_name,
        com_website,
        com_email,
        com_phone,
        com_location,
        com_since,
        com_cat,
        com_size,
        com_des,
        com_video,
        com_facebook,
        com_x,
        com_linked,
        com_instaram
      } = req.body;

      // ✅ Logged-in recruiter info
      const recruiter_id = req.user.recruit_id;
      const com_id = req.user.com_id;

      const [[recruiter]] = await DB.execute(
        `
        SELECT email
        FROM recruit_login
        WHERE recruit_id = ?
        `,
        [recruiter_id]
      );

      const logo_company =
        req.files?.logo_company?.[0]?.filename || null;

      /* ===============================
         VALIDATION
      =============================== */

      if (!com_name || !com_email || !com_phone) {
        return res.status(400).json({
          status: 400,
          message: 'Required fields are missing'
        });
      }

      if (!com_id) {
        return res.status(400).json({
          status: 400,
          message: 'Company ID missing. Please contact admin.'
        });
      }

      /* ===============================
         CHECK COMPANY EXISTS
      =============================== */

      const [existCompany] = await DB.execute(
  `
  SELECT id
  FROM add_company
  WHERE recruiter_id = ?
    AND (
      LOWER(com_name) = LOWER(?)
      OR LOWER(com_email) = LOWER(?)
      OR com_phone = ?
    )
  `,
  [
    recruiter_id,
    com_name,
    com_email,
    com_phone
  ]
);

const [existingByName] = await DB.execute(
  `
  SELECT id
  FROM add_company
  WHERE recruiter_id = ?
    AND LOWER(com_name) = LOWER(?)
  `,
  [recruiter_id, com_name]
);

if (existingByName.length > 0) {
  return res.status(409).json({
    status: 409,
    message: 'Company name already exists'
  });
}

const [existingByEmail] = await DB.execute(
  `
  SELECT id
  FROM add_company
  WHERE recruiter_id = ?
    AND LOWER(com_email) = LOWER(?)
  `,
  [recruiter_id, com_email]
);

if (existingByEmail.length > 0) {
  return res.status(409).json({
    status: 409,
    message: 'Company email already exists'
  });
}

const [existingByPhone] = await DB.execute(
  `
  SELECT id
  FROM add_company
  WHERE recruiter_id = ?
    AND com_phone = ?
  `,
  [recruiter_id, com_phone]
);

if (existingByPhone.length > 0) {
  return res.status(409).json({
    status: 409,
    message: 'Company phone number already exists'
  });
}


        if (existCompany.length > 0) {
          return res.status(409).json({
            status: 409,
            message: 'Company already exists'
          });
        }

      /* ===============================
         INSERT COMPANY
      =============================== */

      const [result] = await DB.execute(
        `
        INSERT INTO add_company
        (
          com_name,
          com_website,
          com_email,
          com_phone,
          com_location,
          com_since,
          com_cat,
          com_size,
          com_des,
          com_video,
          com_facebook,
          com_x,
          com_linked,
          com_instaram,
          logo_company,
          recruiter_id,
          com_id
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          com_name,
          com_website,
          com_email,
          com_phone,
          com_location,
          com_since,
          com_cat,
          com_size,
          com_des,
          com_video,
          com_facebook,
          com_x,
          com_linked,
          com_instaram,
          logo_company,
          recruiter_id,
          com_id
        ]
      );

      console.log("REQ BODY:", req.body);

      await calculateRecruiterTrust({
        recruiterId: recruiter_id,
        email: recruiter?.email || "",
        website: com_website || "",
        jdText: ""
      });


      return res.status(200).json({
        status: 200,
        message: 'New Company Added successfully!',
        result
      });

    } catch (error) {
      console.error('Database error:', error);

      return res.status(500).json({
        status: 500,
        message:
          'An error occurred while saving the New Company / Consultancy.',
        error: error.message
      });
    }
  });
};

module.exports = { CompanyAdd };
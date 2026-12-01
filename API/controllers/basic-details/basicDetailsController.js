const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const DB = require('../../config/db');
const axios = require("axios");   // <-- REQUIRED for Gemini API
const crypto = require("crypto");
const { autoVerifyCandidate } = require("../../services/candidateVerificationService");

// Polyfill for node-fetch
const fetch = require('node-fetch');
global.fetch = fetch;
global.Headers = fetch.Headers;

// ---------------- Multer Storage ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'user_img') {
      cb(null, 'uploads/profile/');
    } else if (file.fieldname === 'resume_upload') {
      cb(null, 'uploads/resume/');
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const imageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/svg+xml'];
  const resumeTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  if (
    (file.fieldname === 'user_img' && imageTypes.includes(file.mimetype)) ||
    (file.fieldname === 'resume_upload' && resumeTypes.includes(file.mimetype))
  ) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type'), false);
  }
};

const upload = multer({ storage, fileFilter });

// ---------------- TEXT EXTRACTION ----------------
async function extractResumeText(filePath, mimetype) {
  if (mimetype === 'application/pdf') {
    const data = await pdf(fs.readFileSync(filePath));
    return data.text;
  } else if (
    mimetype === 'application/msword' ||
    mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    const { value } = await mammoth.extractRawText({ path: filePath });
    return value;
  }
  return '';
}

function generateResumeHash(text = "") {
  return crypto
    .createHash("sha256")
    .update(text.trim().toLowerCase())
    .digest("hex");
}

// ---------------- GEMINI EMBEDDING ----------------
async function generateEmbedding(text) {
  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=" + process.env.GEMINI_API_KEY,
      {
        model: "models/text-embedding-004",
        content: { parts: [{ text }] }
      }
    );

    return response.data.embedding.values;

  } catch (err) {
    console.error("Gemini Embedding Error:", err.response?.data || err.message);
    return [];
  }
}

// ---------------- CONTROLLER ----------------
const basicDetails = async (req, res) => {
  upload.fields([
    { name: 'user_img', maxCount: 1 },
    { name: 'resume_upload', maxCount: 1 }
  ])(req, res, async (err) => {

    if (err) return res.status(400).json({ message: 'Upload error: ' + err.message });

    try {
      const {
        full_name, work_status, jobExpyears, jobExpMonths, user_position, cur_company,
        cur_salary, exp_salary, cur_location, pre_location, sel_industry, job_role,
        job_type, job_shift, user_gender, marital_status, date_birth, user_summary,
        notice_period, video_profile, video_profile_url, users_id
      } = req.body;

      const user_img = req.files?.user_img?.[0]?.filename || null;
      const resume_file = req.files?.resume_upload?.[0];
      const resume_upload = resume_file?.filename || null;

      let resume_text = null;
      let resume_hash = null;

      // ⭐ Extract Resume Text
      if (resume_file) {
        resume_text = await extractResumeText(
          resume_file.path,
          resume_file.mimetype
        );

        resume_hash = generateResumeHash(resume_text);
      }

      // ---------- CHECK IF BASIC DETAILS EXIST ----------
      const [existing] = await DB.execute(
        `SELECT users_id FROM basic_details WHERE users_id = ?`,
        [users_id]
      );

      if (existing.length > 0) {
        return res.status(409).json({
          status: 409,
          message: "Basic details already submitted. You cannot submit again."
        });
      }

      // ---------- INSERT BASIC DETAILS ----------
      await DB.execute(
        `INSERT INTO basic_details (
          full_name, user_img, work_status, jobExpyears, jobExpMonths, user_position,
          cur_company, cur_salary, exp_salary, cur_location, pre_location, sel_industry,
          job_role, job_type, job_shift, user_gender, marital_status, date_birth,
          user_summary, notice_period, resume_upload, video_profile, video_profile_url, users_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          full_name || null,
          user_img || null,
          work_status || null,
          jobExpyears || null,
          jobExpMonths || null,
          user_position || null,
          cur_company || null,
          cur_salary || null,
          exp_salary || null,
          cur_location || null,
          pre_location || null,
          sel_industry || null,
          job_role || null,
          job_type || null,
          job_shift || null,
          user_gender || null,
          marital_status || null,
          date_birth || null,
          user_summary || null,
          notice_period || null,
          resume_upload || null,
          video_profile || null,
          video_profile_url || null,
          users_id
        ]
      );

      // ---------- INSERT RESUME + GEMINI EMBEDDING ----------

      function sanitizeResumeText(text = "") {
          if (!text || typeof text !== "string") return "";

          return text
            // remove emails
            .replace(/\S+@\S+\.\S+/g, " ")
            // remove phone numbers (10–13 digits)
            .replace(/\b\d{10,13}\b/g, " ")
            // remove gender / marital words
            .replace(/\b(male|female|married|single)\b/gi, " ")
            // remove DOB / birth year
            .replace(/\b(19|20)\d{2}\b/g, " ")
            // normalize whitespace
            .replace(/\s+/g, " ")
            .trim();
        }
            if (resume_text) {
          // 🔒 Sanitize resume text before embedding
          const sanitizedResumeText = sanitizeResumeText(resume_text);

          // 🤖 Generate AI embedding from sanitized text
          const geminiEmbedding = await generateEmbedding(sanitizedResumeText);

          let duplicateResume = false;

          if (resume_hash) {
            const [duplicates] = await DB.execute(
              `
              SELECT users_id
              FROM resumes
              WHERE resume_hash = ?
              AND users_id != ?
              `,
              [resume_hash, users_id]
            );

            duplicateResume = duplicates.length > 0;
          }

          // 💾 Store original resume_text + sanitized embedding
          await DB.execute(
            `
            INSERT INTO resumes (users_id, resume_text, embedding, resume_hash)
            VALUES (?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              resume_text = VALUES(resume_text),
              embedding   = VALUES(embedding),
              resume_hash = VALUES(resume_hash)
            `,
            [
              users_id,
              resume_text, // keep original for display/search
              JSON.stringify(geminiEmbedding),
              resume_hash
            ]
          );
        }

        if (resume_text) {
        await autoVerifyCandidate({
          userId: users_id,
          email: req.body.email || "",
          userPosition: user_position || "",
          experienceYears: Number(jobExpyears || 0),
          resumeText: resume_text,
          duplicateResume
        });
      }

      // Update user timestamp
      await DB.execute(`UPDATE users SET updated_at = NOW() WHERE user_id = ?`, [users_id]);

      return res.status(200).json({
        status: 200,
        message: "Basic details submitted successfully",
        uploaded_image: user_img,
        uploaded_resume: resume_upload
      });

    } catch (error) {
      console.error("Database error:", error);
      return res.status(500).json({
        status: 500,
        message: "Error while saving basic details"
      });
    }
  });
};

module.exports = { basicDetails };

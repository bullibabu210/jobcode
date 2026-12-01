const multer = require("multer");
const path = require("path");
const fs = require("fs");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");
const DB = require("../../config/db");
const axios = require("axios");
const crypto = require("crypto");
const { autoVerifyCandidate } = require("../../services/candidateVerificationService");

// ---------------- Multer Config ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/resume/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    allowed.includes(file.mimetype)
      ? cb(null, true)
      : cb(new Error("Invalid resume file type"), false);
  },
});

// ---------------- WAIT FOR FILE (CRITICAL FIX) ----------------
function waitForFile(filePath, timeout = 3000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const interval = setInterval(() => {
      if (
        fs.existsSync(filePath) &&
        fs.statSync(filePath).size > 1500
      ) {
        clearInterval(interval);
        resolve();
      } else if (Date.now() - start > timeout) {
        clearInterval(interval);
        reject(new Error("File not fully written"));
      }
    }, 100);
  });
}

// ---------------- Resume Text Extraction ----------------
async function extractResumeText(filePath, mimetype) {
  const buffer = fs.readFileSync(filePath);

  if (mimetype === "application/pdf") {
    const data = await pdf(buffer);
    return data.text || "";
  }

  if (
    mimetype === "application/msword" ||
    mimetype ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const { value } = await mammoth.extractRawText({ buffer });
    return value || "";
  }

  return "";
}

// ---------------- Sanitizer (AI only) ----------------
function sanitizeResumeText(text = "") {
  return text
    .replace(/\S+@\S+\.\S+/g, " ")
    .replace(/\b\d{10,13}\b/g, " ")
    .replace(/\b(19|20)\d{2}\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}


function generateResumeHash(text = "") {
  return crypto
    .createHash("sha256")
    .update(text.trim().toLowerCase())
    .digest("hex");
}

// ---------------- GEMINI EMBEDDING ----------------

    async function generateEmbedding(text = "") {
  if (!text) return [];

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent",
      {
        content: {
          parts: [{ text }]
        },
        output_dimensionality: 768
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        }
      }
    );

    return response.data.embedding?.values || [];

  } catch (error) {
    console.error(
      "Embedding Error:",
      error.response?.data || error.message
    );
    return [];
  }
}


// ---------------- Controller ----------------
const updateResume = async (req, res) => {
  upload.single("resume_upload")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    const users_id = req.body?.users_id;
    const resume_upload = req.file?.filename;

    const [[candidate]] = await DB.execute(
      `
      SELECT
        U.email,
        B.user_position,
        B.jobExpyears
      FROM users U
      JOIN basic_details B
        ON B.users_id = U.user_id
      WHERE U.user_id = ?
      `,
      [users_id]
    );

    if (!users_id || !resume_upload) {
      return res.status(400).json({ message: "Missing user or resume file" });
    }

    const filePath = path.join("uploads/resume/", resume_upload);

    try {
      // Ensure file is fully written
      await waitForFile(filePath);

      // Extract resume text
      const resume_text = await extractResumeText(
        filePath,
        req.file.mimetype
      );

      const resume_hash = generateResumeHash(resume_text);

      let duplicateResume = false;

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

     // console.log("RAW resume length:", resume_text.length);

      // if (!resume_text || resume_text.trim().length < 300) {
      //   return res.status(400).json({
      //     message:
      //       "Resume is not text-readable. Please upload DOCX or text-based PDF.",
      //   });
      // }

      // 🤖 AI-safe text
      const sanitizedText = sanitizeResumeText(resume_text);
      console.log("SANITIZED length:", sanitizedText.length);

      const embedding = await generateEmbedding(sanitizedText);

      if (!embedding.length) {
        return res.status(500).json({
          message: "Embedding generation failed",
        });
      }

      //  Update resume file reference
      await DB.execute(
        `UPDATE basic_details SET resume_upload = ? WHERE users_id = ?`,
        [resume_upload, users_id]
      );

      //  Insert / Update resume record
      await DB.execute(
  `
  INSERT INTO resumes (
    users_id,
    resume_text,
    embedding,
    resume_hash
  )
  VALUES (?, ?, ?, ?)
  ON DUPLICATE KEY UPDATE
    resume_text = VALUES(resume_text),
    embedding = VALUES(embedding),
    resume_hash = VALUES(resume_hash),
    updated_at = NOW()
  `,
  [
    users_id,
    resume_text,
    JSON.stringify(embedding),
    resume_hash
  ]
);

      await DB.execute(
        `UPDATE users SET updated_at = NOW() WHERE user_id = ?`,
        [users_id]
      );

      await autoVerifyCandidate({
        userId: users_id,
        email: candidate?.email || "",
        userPosition: candidate?.user_position || "",
        experienceYears: Number(candidate?.jobExpyears || 0),
        resumeText: resume_text,
        duplicateResume
      });

      res.json({
        status: 200,
        message: "Resume uploaded & processed successfully",
        resume_length: resume_text.length,
      });
    } catch (error) {
      console.error("Resume upload error:", error);
      res.status(500).json({ error: error.message });
    }
  });
};

module.exports = { updateResume };

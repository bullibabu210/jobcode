const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const upload = multer({
  dest: 'uploads/jd/'
});

async function parseJobDescriptionWithAI(text) {
  if (!text) {
    return {};
  }

  const lowerText = text.toLowerCase();

  let role = "";
  let location = "";
  let experienceMin = "";
  let experienceMax = "";
  let salary = "";
  let employmentType = "";
  let education = "";

  const skillsMaster = [
    "angular",
    "typescript",
    "rxjs",
    "rest api",
    "mysql",
    "node.js",
    "javascript",
    "html",
    "css",
    "react",
    "vue",
    "mongodb",
    "express",
    "aws",
    "docker",
    "git"
  ];

  const foundSkills = skillsMaster.filter(skill =>
    lowerText.includes(skill)
  );

  // Role
  if (lowerText.includes("angular")) {
    role = "Angular Developer";
  }

  if (lowerText.includes("frontend")) {
    role = "Frontend Developer";
  }

  if (lowerText.includes("senior angular")) {
    role = "Senior Angular Developer";
  }

  // Location
  const locations = [
    "hyderabad",
    "bangalore",
    "chennai",
    "pune",
    "mumbai",
    "delhi"
  ];

  const foundLocation = locations.find(loc =>
    lowerText.includes(loc)
  );

  if (foundLocation) {
    location =
      foundLocation.charAt(0).toUpperCase() +
      foundLocation.slice(1);
  }

  // Experience
  const expMatch =
    text.match(/(\d+)\s*[-–]\s*(\d+)\s*years/i);

  if (expMatch) {
    experienceMin = expMatch[1];
    experienceMax = expMatch[2];
  }

  // Salary
  const salaryMatch =
    text.match(/(\d+\s*[-–]\s*\d+\s*LPA)/i);

  if (salaryMatch) {
    salary = salaryMatch[1];
  }

  // Employment type
  if (lowerText.includes("full time")) {
    employmentType = "Full Time";
  }

  if (lowerText.includes("contract")) {
    employmentType = "Contract";
  }

  // Education
  if (lowerText.includes("b.tech")) {
    education = "B.Tech";
  }

  if (lowerText.includes("mca")) {
    education = "MCA";
  }

  return {
    role,
    location,
    experienceMin,
    experienceMax,
    salary,
    employmentType,
    education,
    skills: foundSkills
  };
}

const parseJDDocument = async (req, res) => {
  upload.single('jd_file')(req, res, async (err) => {
    try {
      const file = req.file;

      if (!file) {
        return res.status(400).json({
          error: "JD file required"
        });
      }

      let text = "";

      const ext = path.extname(file.originalname);

      if (ext === '.pdf') {
        const data = await pdfParse(
          fs.readFileSync(file.path)
        );
        text = data.text;
      }

      else if (
        ext === '.docx' ||
        ext === '.doc'
      ) {
        const result =
          await mammoth.extractRawText({
            path: file.path
          });

        text = result.value;
      }

      const parsed =
        await parseJobDescriptionWithAI(text);

      return res.json({
        status: 200,
        ...parsed,
        originalJD: text
      });

    } catch (error) {
      return res.status(500).json({
        error: error.message
      });
    }
  });
};

module.exports = { parseJDDocument };
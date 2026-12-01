// controllers/resumes/resumeController.js
const DB = require('../../config/db');

// Save resume basic info
const createResume = async (req, res) => {
  try {
    const { users_id, title } = req.body;

    if (!users_id || !title) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [result] = await DB.execute(
      "INSERT INTO resumesbuild (users_id, title) VALUES (?, ?)",
      [users_id, title]
    );

    return res.status(200).json({
      message: "Resume created successfully.",
      resume_id: result.insertId,
    });
  } catch (err) {
    console.error("Error inserting resume:", err);
    return res.status(500).json({ error: err.message });
  }
};


const getJobTitles = async (req, res) => {
  try {
    const search = req.query.q || ""; // q comes from frontend

    const [result] = await DB.execute(
      "SELECT id, title FROM job_titles WHERE title LIKE ?",
      [`%${search}%`] // % for partial matching
    );

    return res.status(200).json({
      message: "Fetched Job titles list successfully!",
      data: result,
    });
  } catch (err) {
    console.error("Error fetching job titles:", err);
    return res.status(500).json({ error: err.message });
  }
};

const getSkillList = async (req, res) => {
  try {
    const search = req.query.q || ""; // q comes from frontend

    const [result] = await DB.execute(
      "SELECT id, name FROM skills_list WHERE name LIKE ?",
      [`%${search}%`] // % for partial matching
    );

    return res.status(200).json({
      message: "Fetched skills list successfully!",
      data: result,
    });
  } catch (err) {
    console.error("Error fetching skills list:", err);
    return res.status(500).json({ error: err.message });
  }
};





// Add experience
const addExperience = (req, res) => {
  const { resume_id, job_title, company, years, description } = req.body;
  const sql = "INSERT INTO resume_experience (resume_id, job_title, company, years, description) VALUES (?, ?, ?, ?, ?)";
  DB.query(sql, [resume_id, job_title, company, years, description], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId });
  });
};

// Fetch full resume
const getResume = (req, res) => {
  const { resume_id } = req.params;

  const sqlResume = "SELECT * FROM resumesbuild WHERE resume_id = ?";
  DB.query(sqlResume, [resume_id], (err, resumeResult) => {
    if (err) return res.status(500).json({ error: err.message });

    const resume = resumeResult[0];
    if (!resume) return res.status(404).json({ error: "Resume not found" });

    const sqlExp = "SELECT * FROM resume_experience WHERE resume_id = ?";
    const sqlEdu = "SELECT * FROM resume_education WHERE resume_id = ?";
    const sqlSkills = "SELECT * FROM resume_skills WHERE resume_id = ?";

    DB.query(sqlExp, [resume_id], (err, exp) => {
      if (err) return res.status(500).json({ error: err.message });

      DB.query(sqlEdu, [resume_id], (err, edu) => {
        if (err) return res.status(500).json({ error: err.message });

        DB.query(sqlSkills, [resume_id], (err, skills) => {
          if (err) return res.status(500).json({ error: err.message });

          res.json({
            ...resume,
            experience: exp,
            education: edu,
            skills: skills.map(s => s.skill_name)
          });
        });
      });
    });
  });
};

// Exporting the functions using CommonJS
module.exports = {
  createResume,
  addExperience,
  getResume,
  getJobTitles,
  getSkillList
};

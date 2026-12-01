const multer = require('multer');
const path = require('path');
const DB = require('../../config/db');

/* ===============================
   Multer Storage
=============================== */

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, 'uploads/recruiter-database');
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
      '-' +
      file.originalname.replace(/\s+/g, '_')
    );
  }

});

const upload = multer({
  storage
});

/* ===============================
   Create Candidate
=============================== */

const createRecruiterDatabase = async (req, res) => {

  upload.single('resume_file')(req, res, async (err) => {

    try {

      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          status: 400,
          message: err.message
        });
      }

      if (err) {
        return res.status(500).json({
          status: 500,
          message: 'File upload failed'
        });
      }

      const recruiter_id = req.user?.recruit_id;
      const com_id = req.user?.com_id;

      const {
        candidate_name,
        email,
        mobile,
        job_title,
        skills
      } = req.body;

      /* ===============================
         Validation
      =============================== */

      if (!candidate_name) {
        return res.status(400).json({
          status: 400,
          message: 'Candidate name is required'
        });
      }

      const resume_file =
        req.file ? req.file.filename : null;

      /* ===============================
         Insert Candidate
      =============================== */

      const [result] = await DB.execute(
        `
        INSERT INTO recruiter_database
        (
          com_id,
          recruiter_id,
          candidate_name,
          email,
          mobile,
          job_title,
          skills,
          resume_file
        )
        VALUES (?,?,?,?,?,?,?,?)
        `,
        [
          com_id,
          recruiter_id,
          candidate_name,
          email,
          mobile,
          job_title,
          skills,
          resume_file
        ]
      );

      return res.status(200).json({
        status: 200,
        success: true,
        message:
          'Candidate added successfully',
        candidate_id: result.insertId
      });

    } catch (error) {

      console.error(
        'Recruiter Database Error:',
        error
      );

      return res.status(500).json({
        status: 500,
        message: 'Server Error'
      });

    }

  });

};

module.exports = {
  createRecruiterDatabase
};
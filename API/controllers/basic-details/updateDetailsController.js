const multer = require('multer');
const path = require('path');
const DB = require('../../config/db');

// Configure Multer Storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (file.fieldname === 'user_img') {
            cb(null, 'uploads/profile/');
        } else if (file.fieldname === 'resume_upload') {
            cb(null, 'uploads/resume/');
        }
    },

    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// File filter for image and resume
const fileFilter = (req, file, cb) => {
    const imageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/svg+xml'];
    const resumeTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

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

const updateBasicDetails = async (req, res) => {
    upload.fields([
        { name: 'user_img', maxCount: 1 },
        { name: 'resume_upload', maxCount: 1 }
    ])(req, res, async (err) => {
        if (err) return res.status(500).json({ message: err.message });

        try {
            const clean = (v) => (v === undefined ? null : v);

            const {
                full_name, work_status, jobExpyears, jobExpMonths,
                user_position, cur_company, cur_salary, exp_salary,
                cur_location, pre_location, sel_industry, job_role,
                job_type, job_shift, user_gender, marital_status,
                date_birth, user_summary, notice_period, video_profile,
                video_profile_url, users_id
            } = req.body;

            const user_img = req.files?.user_img?.[0]?.filename || null;
            const resume_upload = req.files?.resume_upload?.[0]?.filename || null;

            const sql = `
                UPDATE basic_details SET 
                    full_name = ?, 
                    user_img = ?, 
                    work_status = ?, 
                    jobExpyears = ?, 
                    jobExpMonths = ?, 
                    user_position = ?, 
                    cur_company = ?, 
                    cur_salary = ?, 
                    exp_salary = ?, 
                    cur_location = ?, 
                    pre_location = ?, 
                    sel_industry = ?, 
                    job_role = ?, 
                    job_type = ?, 
                    job_shift = ?, 
                    user_gender = ?, 
                    marital_status = ?, 
                    date_birth = ?, 
                    user_summary = ?, 
                    notice_period = ?, 
                    resume_upload = ?,
                    video_profile = ?,
                    video_profile_url = ?
                WHERE users_id = ?`;

            const values = [
                clean(full_name), clean(user_img), clean(work_status), clean(jobExpyears),
                clean(jobExpMonths), clean(user_position), clean(cur_company),
                clean(cur_salary), clean(exp_salary), clean(cur_location),
                clean(pre_location), clean(sel_industry), clean(job_role),
                clean(job_type), clean(job_shift), clean(user_gender),
                clean(marital_status), clean(date_birth), clean(user_summary),
                clean(notice_period), clean(resume_upload), clean(video_profile),
                clean(video_profile_url), clean(users_id)
            ];

            await DB.execute(sql, values);

            return res.status(200).json({
                status: 200,
                message: 'Basic details updated successfully.'
            });

        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Database error occurred." });
        }
    });
};


module.exports = { updateBasicDetails };

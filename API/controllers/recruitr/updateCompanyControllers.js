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
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// File filter for image upload
const fileFilter = (req, file, cb) => {
    const imageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/svg+xml'];

    if (file.fieldname === 'logo_company' && imageTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type for ' + file.fieldname), false);
    }
};

const upload = multer({ storage, fileFilter });

const CompanyUpdate = async (req, res, next) => {
    upload.fields([
        { name: 'logo_company', maxCount: 1 },
    ])(req, res, async (err) => {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ message: 'Multer error: ' + err.message });
        } else if (err) {
            return res.status(500).json({ message: 'Upload error: ' + err.message });
        }

        try {
            const { com_name, com_website, com_email, com_phone, com_location, com_since, com_cat, com_size, com_des, com_video, com_facebook, com_x, com_linked, com_instaram, id } = req.body;
            const recruiter_id = req.user.recruit_id;

            const [[recruiter]] = await DB.execute(
            `
            SELECT email
            FROM recruit_login
            WHERE recruit_id = ?
            `,
            [recruiter_id]
            );

            if (!id) {
                return res.status(400).json({ message: 'Company ID is required for updating.' });
            }

            // Check if the company exists
            const [existingCompany] = await DB.execute(
                `SELECT com_name FROM add_company WHERE id = ?`,
                [id]
            );

            if (existingCompany.length === 0) {
                return res.status(404).json({
                    message: 'Company not found!'
                });
            }

            // Handle logo file upload (only if a new logo is provided)
            let logo_company = req.files?.logo_company?.[0]?.filename || null;

            // If updating and no new logo provided, use the existing logo
            if (!logo_company) {
                const [companyData] = await DB.execute(
                    `SELECT logo_company FROM add_company WHERE id = ?`,
                    [id]
                );
                logo_company = companyData[0]?.logo_company || null;
            }

            // Update company details
            const [result] = await DB.execute(
                `UPDATE add_company SET
                    com_name = ?, com_website = ?, com_email = ?, com_phone = ?, com_location = ?, com_since = ?, 
                    com_cat = ?, com_size = ?, com_des = ?, com_video = ?, com_facebook = ?, com_x = ?, com_linked = ?, 
                    com_instaram = ?, logo_company = ?, recruiter_id = ? 
                WHERE id = ?`,
                [
                com_name || null,
                com_website || null,
                com_email || null,
                com_phone || null,
                com_location || null,
                com_since || null,
                com_cat || null,
                com_size || null,
                com_des || null,
                com_video || null,
                com_facebook || null,
                com_x || null,
                com_linked || null,
                com_instaram || null,
                logo_company || null,
                recruiter_id,
                id
                ]
            );

            await calculateRecruiterTrust({
                recruiterId: recruiter_id,
                email: recruiter?.email || "",
                website: com_website || "",
                jdText: ""
           });

            return res.status(200).json({
                status: 200,
                message: 'Company details updated successfully.',
                result
            });
        } catch (error) {
            console.error('Database error:', error);
            return res.status(500).json({
                status: 500,
                message: 'An error occurred while updating the company details.'
            });
        }
    });
};

module.exports = { CompanyUpdate };

const multer = require('multer');
const path = require('path');

const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,

    limits: {
        fileSize: 5 * 1024 * 1024
    },

    fileFilter: (req, file, cb) => {

        const extension = path.extname(file.originalname).toLowerCase();

        if (!['.pdf', '.docx'].includes(extension)) {
            return cb(new Error('Only PDF and DOCX files are allowed'));
        }

        cb(null, true);
    }
});

module.exports = upload;
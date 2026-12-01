const DB = require('../../config/db');

const getCurrentPostion = async (req, res, next) => {
    try {
        const [result] = await DB.execute(
            `SELECT id, full_name, cur_location, user_img cur_salary, exp_salary, pre_location, jobExpyears, jobExpMonths, user_position, cur_company, resume_upload, users_id, notice_period 
             FROM basic_details where users_id= ?`,[users_id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Details fetched successfully!.',
            result
        });

    } catch (error) {
        console.error('Database error:', error);
        return res.status(500).json({
            status: 500,
            message: 'Database error occurred.',
            error: error.message
        });
    }
};

module.exports = { getCurrentPostion };

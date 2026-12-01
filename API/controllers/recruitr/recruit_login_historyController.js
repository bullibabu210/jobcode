const DB = require('../config/db');

const recruitLoginHistory = async (req, res, next) => {
    try {
         const recruit_id = req.query.recruit_id;

        if (!recruit_id) {
            return res.status(400).json({ status: 400, message: 'Recruiter ID is required' });
        }

        const [result] = await DB.execute(
            `SELECT * FROM recruit_login_history WHERE recruit_id = ?`, [recruit_id]
        );

        res.json({
            status: 200,
            message: 'Recruiter login history retrieved successfully.',
            result,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { userLoginHistory };

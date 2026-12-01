const DB = require('../../config/db');

const projectDetails = async (req, res, next) => {
    try {
        const { project_name, client_name, project_status, project_start_date, project_details, project_location, project_site, employment_type, user_role, role_des, skills_used, users_id } = req.body;

        const [result] = await DB.execute(
            `INSERT Projects (project_name, client_name, project_status, project_start_date, project_details, project_location, project_site, employment_type, user_role, role_des, skills_used, users_id) VALUES (?, ?, ?, ?, ?, ?,?, ?, ?, ?, ?, ?)`,
            [project_name, client_name, project_status, project_start_date, project_details, project_location, project_site, employment_type, user_role, role_des, skills_used, users_id]
        );

          // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );


        return res.status(200).json({
            status: 200,
            message: 'Projects details inserted successfully.',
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

module.exports = { projectDetails };

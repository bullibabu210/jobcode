const DB = require('../../config/db');

const update_projectDetails = async (req, res, next) => {
    try {
        const {
            id, 
            project_name,
            client_name,
            project_status,
            project_start_date,
            project_details,
            project_location,
            project_site,
            employment_type,
            user_role,
            role_des,
            skills_used,
            users_id // User ID
        } = req.body;

         if (!id || !users_id) {
                return res.status(400).json({
                    status: 400,
                    message: 'Missing required fields in the request body.'
                });
            }

        const [result] = await DB.execute(
            `UPDATE Projects SET
                project_name = ?,
                client_name = ?,
                project_status = ?,
                project_start_date = ?,
                project_details = ?,
                project_location = ?,
                project_site = ?,
                employment_type = ?,
                user_role = ?,
                role_des = ?,
                skills_used = ?
            WHERE id = ? AND users_id = ?`,
            [
                project_name,
                client_name,
                project_status,
                project_start_date,
                project_details,
                project_location,
                project_site,
                employment_type,
                user_role,
                role_des,
                skills_used,
                id,         
                users_id    
            ]
        );

        // Update the user's updated_at field
        await DB.execute(
            'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
            [users_id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Project details updated successfully!.',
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

module.exports = { update_projectDetails };

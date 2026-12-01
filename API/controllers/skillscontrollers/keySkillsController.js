const DB = require('../../config/db');  // Assuming DB is set up with MySQL

const keySkills = async (req, res) => {
  try {
    const { users_id, skill_name } = req.body;

    if (!users_id || !Array.isArray(skill_name) || skill_name.length === 0) {
      return res.status(400).json({
        status: 400,
        message: 'Invalid input: users_id is required and skill_name must be an array of strings.'
      });
    }

    // ✅ Limit to 10 skills
    if (skill_name.length > 10) {
      return res.status(400).json({
        status: 400,
        message: 'You can only add a maximum of 10 key skills.'
      });
    }

    // First, delete old skills for this user (to avoid duplicates)
    await DB.execute(`DELETE FROM keyskills WHERE users_id = ?`, [users_id]);

    // Prepare values for bulk insert
    const values = skill_name.map(skill => [users_id, skill]);

    // Insert new skills
    await DB.query(
      `INSERT INTO keyskills (users_id, skill_name) VALUES ?`,
      [values]
    );

      // update the user table update_at column in users table
          await DB.execute(
              'UPDATE users SET updated_at = NOW() WHERE user_id = ?',
              [users_id]
          );


    return res.status(200).json({
      status: 200,
      message: 'Skills saved successfully',
      total_skills: skill_name.length
    });

  } catch (error) {
    console.error('Database Error:', error);
    return res.status(500).json({
      status: 500,
      message: 'An error occurred while saving skills',
      error: error.message
    });
  }
};

module.exports = { keySkills };

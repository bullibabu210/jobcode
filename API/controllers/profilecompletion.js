const db = require('../config/db');

const getProfileCompletion = async (req, res) => {
  try {
    const users_id = req.params.users_id; // get from params, not query
    let completion = 0;
    //console.log('Received users_id:', users_id);

    // --- 1. Basic Details + Profile Summary (25%) + Resume (15%) = 40% ---
    const [userRows] = await db.query(`
      SELECT id FROM basic_details WHERE users_id = ?
    `, [users_id]);
    if (userRows.length) {
      completion += 10;
    }

    const [userResume] = await db.query(`
      SELECT id FROM basic_details WHERE resume_upload IS NOT NULL AND resume_upload != '' AND users_id = ?
    `, [users_id]);
    if (userResume.length) {
      completion += 15;
    }

     const [uservideo] = await db.query(`
      SELECT id FROM basic_details WHERE video_profile IS NOT NULL AND video_profile != '' AND users_id = ?
    `, [users_id]);
    if (uservideo.length) {
      completion += 15;
    }

    // --- 2. Work Experience (15%) ---
    const [experience] = await db.query(`
      SELECT id FROM work_experience WHERE users_id = ?
    `, [users_id]);
    if (experience.length) {
      completion += 15;
    }

    // --- 3. Education Details (10%) ---
    const [education] = await db.query(`
      SELECT id FROM education_details WHERE users_id = ?
    `, [users_id]);
    if (education.length) {
      completion += 10;
    }

    // --- 4. Certifications (10%) ---
    const [certs] = await db.query(`
      SELECT id FROM certification WHERE users_id = ?
    `, [users_id]);
    if (certs.length) {
      completion += 10;
    }

    // --- 5. Skills (15%) ---
    const [skilldetails] = await db.query(`
      SELECT id FROM skill_details WHERE users_id = ?
    `, [users_id]);
    if (skilldetails.length) {
      completion += 15;
    }

    // --- 6. Languages (10%) ---
    const [languagedetails] = await db.query(`
      SELECT id FROM language_details WHERE users_id = ?
    `, [users_id]);
    if (languagedetails.length) {
      completion += 10;
    }

    // --- Final Response ---
    res.json({
      users_id,
      completionPercentage: completion,
      status: completion === 100 ? 'complete' : 'incomplete'
    });

  } catch (error) {
    console.error('Error calculating profile completion:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getProfileCompletion };

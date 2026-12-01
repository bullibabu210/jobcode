const DB = require('../../config/db');

const getShortlistedCandidates = async (req, res) => {
  try {
    // recruiterId is coming from query params
    const recruiterId = req.query.recruiterId;

    if (!recruiterId) {
      return res.status(400).json({ message: "Recruiter ID is required" });
    }

    const [result] = await DB.execute(
      'SELECT candidate_id FROM shortlisted_candidates WHERE recruiter_id = ?',
      [Number(recruiterId)] // convert string → number (best practice)
    );

    return res.status(200).json({
      message: "Shortlisted candidates fetched successfully!",
      data: result.map(row => row.candidate_id),
    });

  } catch (err) {
    console.error("Error fetching shortlisted candidates:", err);
    return res.status(500).json({ error: err.message });
  }
};

module.exports = { getShortlistedCandidates };

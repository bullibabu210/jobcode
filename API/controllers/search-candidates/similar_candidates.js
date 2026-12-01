const DB = require("../../config/db");

/* cosine similarity */

function cosineSimilarity(a = [], b = []) {

  if (!a.length || !b.length) return 0;

  let dot = 0;
  let na = 0;
  let nb = 0;

  for (let i = 0; i < a.length; i++) {

    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];

  }

  return dot / (Math.sqrt(na) * Math.sqrt(nb));

}

const getSimilarCandidates = async (req, res) => {

  try {

    const candidateId = req.params.candidateId;

    /* Get target candidate embedding */

    const [[candidate]] = await DB.execute(
      `
      SELECT embedding
      FROM resumes
      WHERE users_id = ?
      `,
      [candidateId]
    );

    if (!candidate || !candidate.embedding) {
      return res.json({ result: [] });
    }

    const targetEmbedding = JSON.parse(candidate.embedding);

    /* Fetch other candidates */

    const [candidates] = await DB.execute(
      `
      SELECT 
        U.user_id,
        U.name,
        B.user_position,
        B.cur_location,
        B.jobExpyears,
        R.embedding

      FROM users U
      JOIN basic_details B ON U.user_id = B.users_id
      LEFT JOIN resumes R ON R.users_id = U.user_id

      WHERE U.user_id != ?
      LIMIT 500
      `,
      [candidateId]
    );

    const results = [];

    for (const user of candidates) {

      if (!user.embedding) continue;

      let similarity = 0;

      try {

        const embedding = JSON.parse(user.embedding);

        similarity = cosineSimilarity(
          targetEmbedding,
          embedding
        );

      } catch {}

      const score = Math.round(similarity * 100);

      if (score < 40) continue;

      results.push({
        ...user,
        similarity: score
      });

    }

    results.sort((a, b) => b.similarity - a.similarity);

    res.json({
      status: 200,
      result: results.slice(0, 20)
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

module.exports = { getSimilarCandidates };
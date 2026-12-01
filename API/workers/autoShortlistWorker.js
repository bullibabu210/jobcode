const autoShortlistQueue = require("../queues/autoShortlistQueue");
const DB = require("../config/db");

autoShortlistQueue.process(async (job) => {

  const { recruiterId, candidateId, searchText, matchScore } = job.data;

  await DB.execute(`
    INSERT INTO ats_shortlist
  (
    recruiter_id,
    candidate_id,
    search_text,
    match_score,
    ai_score,
    skill_score,
    title_score,
    experience_score,
    match_reason
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON DUPLICATE KEY UPDATE
    match_score = VALUES(match_score),
    updated_at = NOW()
  `,
  [
    recruiterId,
    user.user_id,
    searchText,
    matchScore,
    Math.round(ai * 100),
    Math.round(sScore * 100),
    Math.round(tScore * 100),
    Math.round(eScore * 100),
    JSON.stringify(reason)
  ]);

});

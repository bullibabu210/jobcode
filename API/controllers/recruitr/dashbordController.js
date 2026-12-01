const DB = require('../../config/db');

const recruiterDashboard = async (req, res) => {
  try {

    const { recruiter_id } = req.query;

    if (!recruiter_id) {
      return res.status(400).json({
        status: 400,
        message: 'recruiter_id is required'
      });
    }

    /* ===========================
       TOTAL JOBS
    =========================== */

    const [[totalJobs]] = await DB.execute(
      `
      SELECT COUNT(*) AS totalJobs
      FROM post_job
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    /* ===========================
       ACTIVE JOBS
    =========================== */

    const [[activeJobs]] = await DB.execute(
      `
      SELECT COUNT(*) AS activeJobs
      FROM post_job
      WHERE recruiter_id = ?
      AND last_date >= CURDATE()
      `,
      [recruiter_id]
    );

    /* ===========================
       EXPIRED JOBS
    =========================== */

    const [[expiredJobs]] = await DB.execute(
      `
      SELECT COUNT(*) AS expiredJobs
      FROM post_job
      WHERE recruiter_id = ?
      AND last_date < CURDATE()
      `,
      [recruiter_id]
    );

    /* ===========================
       TOTAL APPLICANTS
    =========================== */

    const [[totalApplicants]] = await DB.execute(
      `
      SELECT COUNT(*) AS totalApplicants
      FROM apply_job
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    /* ===========================
       SHORTLISTED
    =========================== */

    const [[shortlistedCandidates]] = await DB.execute(
      `
      SELECT COUNT(*) AS shortlistedCandidates
      FROM shortlisted_candidates
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    /* ===========================
       INTERVIEWS SCHEDULED
    =========================== */

    const [[interviewsScheduled]] = await DB.execute(
      `
      SELECT COUNT(*) AS interviewsScheduled
      FROM shortlisted_candidates
      WHERE recruiter_id = ?
      AND interview_date IS NOT NULL
      `,
      [recruiter_id]
    );

    const [[trust]] = await DB.execute(
`
SELECT trust_score
FROM recruiter_trust_score
WHERE recruiter_id = ?
`,
[recruiter_id]
);

const [[verified]] = await DB.execute(
`
SELECT COUNT(*) AS verifiedCandidates
FROM candidate_auto_verification
WHERE verification_status = 'verified'
`
);

const [[aiRecommended]] = await DB.execute(
`
SELECT COUNT(*) AS aiRecommendedCandidates
FROM ats_shortlist
WHERE recruiter_id = ?
`,
[recruiter_id]
);

const [[avgAiScore]] = await DB.execute(
`
SELECT ROUND(AVG(ai_score)) AS avgAiScore
FROM ats_shortlist
WHERE recruiter_id = ?
`,
[recruiter_id]
);

const [[searches]] = await DB.execute(
`
SELECT COUNT(*) AS resumeSearches
FROM recruiter_searches
WHERE recruiter_id = ?
`,
[recruiter_id]
);

const [[applications]] = await DB.execute(
`
SELECT COUNT(*) AS applications
FROM apply_job
WHERE recruiter_id = ?
`,
[recruiter_id]
);

const [[shortlisted]] = await DB.execute(
`
SELECT COUNT(*) AS shortlisted
FROM ats_shortlist
WHERE recruiter_id = ?
`,
[recruiter_id]
);

const [[interviewed]] = await DB.execute(
`
SELECT COUNT(*) AS interviewed
FROM ats_shortlist
WHERE recruiter_id = ?
AND pipeline_stage = 'interview'
`,
[recruiter_id]
);

const [[selected]] = await DB.execute(
`
SELECT COUNT(*) AS selected
FROM ats_shortlist
WHERE recruiter_id = ?
AND status = 'selected'
`,
[recruiter_id]
);

const [upcomingInterviews] = await DB.execute(
`
SELECT
candidate_id,
interview_date,
pipeline_stage
FROM ats_shortlist
WHERE recruiter_id = ?
AND interview_date IS NOT NULL
AND interview_date >= CURDATE()
ORDER BY interview_date ASC
LIMIT 5
`,
[recruiter_id]
);

const [recentJobs] = await DB.execute(
`
SELECT
    job_id,
    job_title,
    job_type,
    job_location,
    job_skill,
    created_at,
    last_date,

    CASE
        WHEN last_date >= CURDATE()
        THEN 'Active'
        ELSE 'Expired'
    END AS job_status

FROM post_job
WHERE recruiter_id = ?
ORDER BY created_at DESC
LIMIT 5
`,
[recruiter_id]
);

recentJobs.forEach(job => {

  try {

    job.job_skill = JSON.parse(
      job.job_skill || '[]'
    );

  } catch (error) {

    console.error(
      "Skill Parse Error:",
      error
    );

    job.job_skill = [];

  }

});


  const [recentSearches] = await DB.execute(
  `
  SELECT
    search_text,
    normalized_keyword,
    total_scanned,
    total_shortlisted,
    total_suggested,
    created_at
  FROM recruiter_searches
  WHERE recruiter_id = ?
  ORDER BY created_at DESC
  LIMIT 5
  `,
  [recruiter_id]
  );

    return res.status(200).json({
      status: 200,
      summary: {
        totalJobs: totalJobs.totalJobs || 0,
        activeJobs: activeJobs.activeJobs || 0,
        expiredJobs: expiredJobs.expiredJobs || 0,
        totalApplicants:totalApplicants.totalApplicants || 0,
        shortlistedCandidates:shortlistedCandidates.shortlistedCandidates || 0,
        interviewsScheduled:interviewsScheduled.interviewsScheduled || 0
      },
      recruitingInsights: {
        aiRecommendedCandidates:aiRecommended.aiRecommendedCandidates || 0,
        recruiterTrustScore:trust?.trust_score || 0,
        verifiedCandidates:verified?.verifiedCandidates || 0,
        resumeSearches:searches?.resumeSearches || 0
      },
      hiringFunnel: {
        applications:applications?.applications || 0,
        shortlisted:shortlisted?.shortlisted || 0,
        interviewed:interviewed?.interviewed || 0,
        selected:selected?.selected || 0
      },

upcomingInterviews,

recentJobs,

recentSearches
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      status: 500,
      message: 'Dashboard fetch failed',
      error: error.message
    });

  }
};

module.exports = {
  recruiterDashboard
};
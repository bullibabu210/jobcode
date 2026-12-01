const DB = require('../../config/db');

const recruiterAnalytics = async (req, res) => {

  try {

    const { recruiter_id } = req.query;

    if (!recruiter_id) {
      return res.status(400).json({
        status: 400,
        message: 'recruiter_id is required'
      });
    }

    /* =================================
       ANALYTICS SUMMARY
    ================================= */

    const [[avgMatch]] = await DB.execute(
      `
      SELECT
      ROUND(AVG(match_score),0) avgMatchScore
      FROM ats_shortlist
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    const [[resumeSearches]] = await DB.execute(
      `
      SELECT COUNT(*) totalSearches
      FROM recruiter_searches
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    const [[aiRecommended]] = await DB.execute(
      `
      SELECT COUNT(*) aiRecommended
      FROM ats_shortlist
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    const [[applied]] = await DB.execute(
      `
      SELECT COUNT(*) applied
      FROM apply_job
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    const [[hired]] = await DB.execute(
      `
      SELECT COUNT(*) hired
      FROM ats_shortlist
      WHERE recruiter_id = ?
      AND pipeline_stage='Hired'
      `,
      [recruiter_id]
    );

    const hiringConversion =
      applied.applied > 0
        ? Number(
            (
              (hired.hired /
                applied.applied) *
              100
            ).toFixed(0)
          )
        : 0;

    /* =================================
       HIRING FUNNEL
    ================================= */

    const [[screened]] = await DB.execute(
      `
      SELECT COUNT(*) screened
      FROM ats_shortlist
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    const [[shortlisted]] = await DB.execute(
      `
      SELECT COUNT(*) shortlisted
      FROM ats_shortlist
      WHERE recruiter_id = ?
      AND (
      status='Shortlisted'
      OR pipeline_stage='Shortlisted'
      )
      `,
      [recruiter_id]
    );

    const [[interviewed]] = await DB.execute(
      `
      SELECT COUNT(*) interviewed
      FROM ats_shortlist
      WHERE recruiter_id = ?
      AND pipeline_stage='Interview'
      `,
      [recruiter_id]
    );

    const [[offer]] = await DB.execute(
      `
      SELECT COUNT(*) offers
      FROM ats_shortlist
      WHERE recruiter_id = ?
      AND pipeline_stage='Offer'
      `,
      [recruiter_id]
    );

    /* =================================
       SEARCH ANALYTICS
    ================================= */

    const [[searchAnalytics]] = await DB.execute(
      `
      SELECT
      COUNT(*) totalSearches,
      COALESCE(SUM(total_scanned),0) totalScanned,
      COALESCE(SUM(total_shortlisted),0) totalShortlisted
      FROM recruiter_searches
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    const searchSuccessRate =
      searchAnalytics.totalScanned > 0
        ? Number(
            (
              (
                searchAnalytics.totalShortlisted /
                searchAnalytics.totalScanned
              ) * 100
            ).toFixed(0)
          )
        : 0;

    /* =================================
       APPLICATION TREND
    ================================= */

    const [applicationTrend] = await DB.execute(
        `
        SELECT
        YEAR(applied_date) AS year,
        MONTH(applied_date) AS monthNumber,
        DATE_FORMAT(MIN(applied_date),'%b %Y') AS month,
        COUNT(*) AS applications
        FROM apply_job
        WHERE recruiter_id = ?
        GROUP BY
        YEAR(applied_date),
        MONTH(applied_date)
        ORDER BY
        YEAR(applied_date),
        MONTH(applied_date)
        `,
        [recruiter_id]
        );

    /* =================================
       TOP SKILLS
    ================================= */

    const [topSkills] = await DB.execute(
      `
      SELECT
      normalized_keyword skill,
      COUNT(*) searchCount
      FROM recruiter_searches
      WHERE recruiter_id = ?
      AND normalized_keyword IS NOT NULL
      GROUP BY normalized_keyword
      ORDER BY COUNT(*) DESC
      LIMIT 10
      `,
      [recruiter_id]
    );

    /* =================================
       TOP JOBS
    ================================= */

      /* =================================
   TOP PERFORMING JOBS
================================= */

const [topJobs] = await DB.execute(
`
SELECT
    p.job_id,
    p.job_title,

    COUNT(DISTINCT a.id) AS applications,

    COUNT(
        DISTINCT CASE
        WHEN s.pipeline_stage = 'Shortlisted'
        THEN s.id
        END
    ) AS shortlisted,

    COUNT(
        DISTINCT CASE
        WHEN s.pipeline_stage = 'Hired'
        THEN s.id
        END
    ) AS hired

FROM post_job p

LEFT JOIN apply_job a
    ON a.job_id = p.job_id

LEFT JOIN ats_shortlist s
    ON s.candidate_id = a.candidate_id
    AND s.recruiter_id = p.recruiter_id

WHERE p.recruiter_id = ?

GROUP BY
    p.job_id,
    p.job_title

ORDER BY applications DESC

LIMIT 10
`,
[recruiter_id]
);

    /* =================================
       PRODUCTIVITY
    ================================= */

    const productivity = {
      resumeSearches:
        resumeSearches.totalSearches || 0,

      candidatesReviewed:
        screened.screened || 0,

      atsShortlisted:
        shortlisted.shortlisted || 0,

      interviewsScheduled:
        interviewed.interviewed || 0,

      offersSent:
        offer.offers || 0
    };

    /* =================================
       TRUST SCORE
    ================================= */

    const [[trust]] = await DB.execute(
      `
      SELECT trust_score
      FROM recruiter_trust_score
      WHERE recruiter_id = ?
      `,
      [recruiter_id]
    );

    /* =================================
   INTERVIEW ANALYTICS
================================= */

const [[scheduledInterviews]] = await DB.execute(
`
SELECT COUNT(*) total
FROM ats_shortlist
WHERE recruiter_id = ?
AND interview_date IS NOT NULL
`,
[recruiter_id]
);

const [[completedInterviews]] = await DB.execute(
`
SELECT COUNT(*) total
FROM ats_shortlist
WHERE recruiter_id = ?
AND interview_date < CURDATE()
`,
[recruiter_id]
);

const [[selectedCandidates]] = await DB.execute(
`
SELECT COUNT(*) total
FROM ats_shortlist
WHERE recruiter_id = ?
AND pipeline_stage = 'Hired'
`,
[recruiter_id]
);

const noShows =
Math.max(
0,
(scheduledInterviews.total || 0) -
(completedInterviews.total || 0)
);

const interviewSuccessRate =
completedInterviews.total > 0
? Number(
(
(selectedCandidates.total /
completedInterviews.total)
* 100
).toFixed(0)
)
: 0;

/* =================================
   SOURCE ANALYTICS
================================= */

const candidateSourceAnalytics = [
{
source: 'Internal Database',
candidates: applied.applied || 0,
percentage: 100
}
];

/* =================================
   RECRUITER INFO
================================= */

const [[recruiter]] = await DB.execute(
`
SELECT *
FROM recruit_login
WHERE recruit_id = ?
`,
[recruiter_id]
);

/* =================================
   COMPANY VERIFICATION
================================= */

const [[company]] = await DB.execute(
`
SELECT COUNT(*) total
FROM add_company
WHERE recruiter_id = ?
`,
[recruiter_id]
);


let recruiterRating = 'C';

if ((trust?.trust_score || 0) >= 90) {
recruiterRating = 'A+';
}
else if ((trust?.trust_score || 0) >= 80) {
recruiterRating = 'A';
}
else if ((trust?.trust_score || 0) >= 70) {
recruiterRating = 'B';
}

    return res.status(200).json({

      status: 200,
      analyticsSummary: {
        avgMatchScore:avgMatch.avgMatchScore || 0,
        resumeSearches:resumeSearches.totalSearches || 0,
        aiRecommended:aiRecommended.aiRecommended || 0,
        hiringConversion
      },

      hiringFunnel: {
        applied: applied.applied || 0,
        screened:screened.screened || 0,
        shortlisted:shortlisted.shortlisted || 0,
        interviewed:interviewed.interviewed || 0,
        offers:offer.offers || 0,
        hired:hired.hired || 0
      },

      searchAnalytics: {
        totalSearches:searchAnalytics.totalSearches || 0,
        totalScanned:searchAnalytics.totalScanned || 0,
        totalShortlisted: searchAnalytics.totalShortlisted || 0,
        searchSuccessRate
      },

      aiInsights: {

        averageMatchScore:avgMatch.avgMatchScore || 0,
        topSkill:topSkills[0]?.skill || '',
        topSkillGap:'',
        fastestHiringRole: topJobs[0]?.job_title || ''
      },

      interviewAnalytics: {
        scheduled:scheduledInterviews.total || 0,
        completed:completedInterviews.total || 0,
        noShows:noShows || 0,
        selected:selectedCandidates.total || 0,
        successRate:interviewSuccessRate
    },

      applicationTrend,
      topSkills,
      topJobs,
      productivity,
      trustAnalytics: {
        trustScore:trust?.trust_score || 0,
        emailVerified:recruiter?.email_verified || false,
        companyVerified:(company?.total || 0) > 0,
        recruiterRating
    }

    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      status: 500,
      message: 'Analytics fetch failed',
      error: error.message
    });

  }
};

module.exports = {
  recruiterAnalytics
};
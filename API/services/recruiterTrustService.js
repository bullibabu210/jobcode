const DB = require("../config/db");

function isCorporateEmail(email = "") {
  const freeDomains = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
    "icloud.com"
  ];

  const domain = email.split("@")[1]?.toLowerCase();

  if (!domain) return false;

  return !freeDomains.includes(domain);
}

function isFakeEmail(email = "") {
  const suspicious = [
    "mailinator",
    "10minutemail",
    "tempmail",
    "guerrillamail"
  ];

  const lower = email.toLowerCase();

  return suspicious.some(d => lower.includes(d));
}

function scoreWebsite(url = "") {
  if (!url) return 0;

  const lower = url.toLowerCase();

  if (
    lower.includes("localhost") ||
    lower.includes("test") ||
    lower.includes("demo")
  ) {
    return -20;
  }

  if (
    lower.startsWith("http://") ||
    lower.startsWith("https://")
  ) {
    return 15;
  }

  return 5;
}

function scoreJDQuality(jdText = "") {
  if (!jdText) {
    return 0;
  }

  if (jdText.length < 100) {
    return -20;
  }

  let score = 0;

  if (/responsibilities/i.test(jdText)) score += 5;
  if (/skills/i.test(jdText)) score += 5;
  if (/experience/i.test(jdText)) score += 5;
  if (/location/i.test(jdText)) score += 5;
  if (/salary/i.test(jdText)) score += 5;

  if (/urgent hiring!!!|earn money fast|apply now/i.test(jdText)) {
    score -= 30;
  }

  return score;
}

async function getComplaintScore(recruiterId) {
  const [[row]] = await DB.execute(
    `
    SELECT COUNT(*) AS total
    FROM recruiter_complaints
    WHERE recruiter_id = ?
      AND status = 'open'
    `,
    [recruiterId]
  );

  const count = row.total || 0;

  if (count >= 5) return -50;
  if (count >= 3) return -30;
  if (count >= 1) return -10;

  return 0;
}

async function calculateRecruiterTrust({
  recruiterId,
  email,
  website,
  jdText
}) {
  let trustScore = 50;
  let riskFlags = [];
  let complaintScore = 0;
  let conversionScore = 0;
  let postingBehaviorScore = 0;

  let corporateEmailScore = 0;
  let fakeEmailScore = 0;
  let websiteScore = 0;
  let jdQualityScore = 0;

  if (isCorporateEmail(email)) {
    corporateEmailScore = 25;
    trustScore += 25;
  } else {
    riskFlags.push("Free email domain");
  }

  if (isFakeEmail(email)) {
    fakeEmailScore = -50;
    trustScore -= 50;
    riskFlags.push("Fake email detected");
  }

  websiteScore = scoreWebsite(website);
  trustScore += websiteScore;

  if (websiteScore <= 0) {
    riskFlags.push("Weak company website");
  }

  jdQualityScore = scoreJDQuality(jdText);
  trustScore += jdQualityScore;

  if (jdQualityScore < 0) {
    riskFlags.push("Low quality job posting");
  }
try {
  complaintScore =
    await getComplaintScore(recruiterId);
} catch (err) {
  console.log("Complaint score skipped:", err.message);
}

try {
  conversionScore =
    await getConversionScore(recruiterId);
} catch (err) {
  console.log("Conversion score skipped:", err.message);
}

try {
  postingBehaviorScore =
    await getPostingBehaviorScore(recruiterId);
} catch (err) {
  console.log("Posting score skipped:", err.message);
}

trustScore += complaintScore;
trustScore += conversionScore;
trustScore += postingBehaviorScore;

if (complaintScore < 0) {
  riskFlags.push("Candidate complaints");
}

if (postingBehaviorScore < 0) {
  riskFlags.push("Abnormal posting activity");
}

  trustScore = Math.max(0, Math.min(100, trustScore));


  let trustStatus = "new_recruiter";

  if (trustScore >= 80) {
    trustStatus = "verified_recruiter";
  } else if (trustScore >= 60) {
    trustStatus = "trusted_recruiter";
  } else if (trustScore < 30) {
    trustStatus = "suspicious_recruiter";
  }

  console.log("Recruiter trust insert:", {
  recruiterId,
  corporateEmailScore,
  fakeEmailScore,
  websiteScore,
  jdQualityScore,
  complaintScore,
  conversionScore,
  postingBehaviorScore,
  trustScore,
  trustStatus
});


  await DB.execute(
  `
  INSERT INTO recruiter_trust_score (
    recruiter_id,
    corporate_email_score,
    fake_email_score,
    website_score,
    jd_quality_score,
    complaint_score,
    conversion_score,
    posting_behavior_score,
    trust_score,
    trust_status,
    risk_flags
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

  ON DUPLICATE KEY UPDATE
    corporate_email_score = VALUES(corporate_email_score),
    fake_email_score = VALUES(fake_email_score),
    website_score = VALUES(website_score),
    jd_quality_score = VALUES(jd_quality_score),
    complaint_score = VALUES(complaint_score),
    conversion_score = VALUES(conversion_score),
    posting_behavior_score = VALUES(posting_behavior_score),
    trust_score = VALUES(trust_score),
    trust_status = VALUES(trust_status),
    risk_flags = VALUES(risk_flags)
  `,
  [
    recruiterId,
    corporateEmailScore,
    fakeEmailScore,
    websiteScore,
    jdQualityScore,
    complaintScore,
    conversionScore,
    postingBehaviorScore,
    trustScore,
    trustStatus,
    JSON.stringify(riskFlags)
  ]
);

  return {
    trustScore,
    trustStatus,
    riskFlags
  };
}

async function getConversionScore(recruiterId) {
  const [[row]] = await DB.execute(
    `
    SELECT
      SUM(
        CASE
          WHEN status IN ('shortlisted', 'interview_scheduled')
          THEN 1
          ELSE 0
        END
      ) AS shortlisted,

      SUM(
        CASE
          WHEN status IN ('selected', 'hired', 'offer_accepted')
          THEN 1
          ELSE 0
        END
      ) AS hired

    FROM shortlisted_candidates
    WHERE recruiter_id = ?
    `,
    [recruiterId]
  );

  const shortlisted = Number(row.shortlisted || 0);
  const hired = Number(row.hired || 0);

  if (shortlisted < 5) {
    return 0;
  }

  const ratio = hired / shortlisted;

  if (ratio >= 0.30) return 25;
  if (ratio >= 0.20) return 15;
  if (ratio >= 0.10) return 8;
  if (ratio < 0.03) return -20;

  return 0;
}

async function getPostingBehaviorScore(recruiterId) {
  const [[row]] = await DB.execute(
    `
    SELECT COUNT(*) AS jobs_today
    FROM post_job
    WHERE recruiter_id = ?
      AND DATE(created_at) = CURDATE()
    `,
    [recruiterId]
  );

  const jobs = row.jobs_today || 0;

  if (jobs > 100) return -50;
  if (jobs > 50) return -25;
  if (jobs > 20) return -10;

  return 0;
}

module.exports = {
  calculateRecruiterTrust
};
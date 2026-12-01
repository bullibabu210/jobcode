const DB = require("../config/db");

function detectFakeEmail(email = "") {
  const suspicious = [
    "tempmail",
    "10minutemail",
    "guerrillamail",
    "mailinator"
  ];

  const lower = email.toLowerCase();

  return suspicious.some(d => lower.includes(d));
}

function hasLinkedIn(text = "") {
  return /linkedin\.com/i.test(text);
}

function hasGitHub(text = "") {
  return /github\.com/i.test(text);
}

function hasPortfolio(text = "") {
  return /portfolio|behance|dribbble/i.test(text);
}

function getProjectStrength(text = "") {
  let score = 0;

  if (/developed|implemented|built|created/i.test(text)) score += 25;
  if (/\d+%|\d+\s+users|\d+\s+projects/i.test(text)) score += 25;
  if (/api|database|deployment|architecture/i.test(text)) score += 25;
  if (/team size|client|production/i.test(text)) score += 25;

  return score;
}

async function autoVerifyCandidate({
  userId,
  email,
  userPosition,
  experienceYears,
  resumeText,
  duplicateResume
}) {
  let trustScore = 100;
  const riskFlags = [];

  if (duplicateResume) {
    trustScore -= 40;
    riskFlags.push("Duplicate resume");
  }

  if (detectFakeEmail(email)) {
    trustScore -= 25;
    riskFlags.push("Fake email");
  }

  const linkedin = hasLinkedIn(resumeText);
  const github = hasGitHub(resumeText);
  const portfolio = hasPortfolio(resumeText);

  const projectStrength = getProjectStrength(resumeText);

  if (projectStrength < 20 && experienceYears >= 3) {
    trustScore -= 20;
    riskFlags.push("Weak project evidence");
  }

  let verificationStatus = "verified";

  if (trustScore < 40) {
    verificationStatus = "high_risk";
  } else if (trustScore < 70) {
    verificationStatus = "review_required";
  }

  await DB.execute(
    `
    INSERT INTO candidate_auto_verification (
      user_id,
      duplicate_resume,
      fake_email,
      linkedin_found,
      github_found,
      portfolio_found,
      project_strength_score,
      trust_score,
      verification_status,
      risk_flags
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      duplicate_resume = VALUES(duplicate_resume),
      fake_email = VALUES(fake_email),
      linkedin_found = VALUES(linkedin_found),
      github_found = VALUES(github_found),
      portfolio_found = VALUES(portfolio_found),
      project_strength_score = VALUES(project_strength_score),
      trust_score = VALUES(trust_score),
      verification_status = VALUES(verification_status),
      risk_flags = VALUES(risk_flags)
    `,
    [
      userId,
      duplicateResume ? 1 : 0,
      detectFakeEmail(email) ? 1 : 0,
      linkedin ? 1 : 0,
      github ? 1 : 0,
      portfolio ? 1 : 0,
      projectStrength,
      trustScore,
      verificationStatus,
      JSON.stringify(riskFlags)
    ]
  );
}

module.exports = {
  autoVerifyCandidate
};
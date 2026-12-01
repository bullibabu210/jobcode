function generateCandidateIntelligence({
  user,
  finalScore,
  skillScore,
  roleScore,
  fakeScore,
  verificationScore,
  matchedSkills = [],
  missingSkills = [],
  finalSalary,
  finalNoticePeriod,
  aiEvidenceScore = 0,
  roleRelationship = "unknown"
}) {
  const expYears = Number(user.user_exp_y || 0);

  let hireabilityScore =
    finalScore * 0.45 +
    skillScore * 0.20 +
    roleScore * 0.15 +
    verificationScore * 0.10 +
    aiEvidenceScore * 0.10;

  hireabilityScore = Math.round(
    Math.min(100, hireabilityScore)
  );

  let hireRecommendation = "Reject";

  if (hireabilityScore >= 85) {
    hireRecommendation = "Strong Hire";
  } else if (hireabilityScore >= 70) {
    hireRecommendation = "Hire";
  } else if (hireabilityScore >= 50) {
    hireRecommendation = "Consider";
  }

  let interviewRisk = "Low";

  if (fakeScore >= 60 || verificationScore < 50) {
    interviewRisk = "High";
  } else if (
    fakeScore >= 30 ||
    missingSkills.length >= 3
  ) {
    interviewRisk = "Medium";
  }

  let joiningProbability = 70;

  if (
    user.notice_period &&
    String(user.notice_period).includes("60")
  ) {
    joiningProbability -= 20;
  }

  if (finalSalary && user.expSalary) {
    const expected =
      Number(
        String(user.expSalary).replace(/[^\d]/g, "")
      );

    const offered =
      Number(
        String(finalSalary).replace(/[^\d]/g, "")
      );

    if (expected > offered) {
      joiningProbability -= 15;
    }
  }

  joiningProbability = Math.max(
    10,
    joiningProbability
  );

  let projectAuthenticity = 50;

  if (expYears >= 5) projectAuthenticity += 20;
  if (matchedSkills.length >= 4) projectAuthenticity += 15;
  if (verificationScore >= 80) projectAuthenticity += 15;

  projectAuthenticity = Math.min(
    100,
    projectAuthenticity
  );

  const interviewQuestions = matchedSkills
    .slice(0, 5)
    .map(skill => `Explain your real experience with ${skill}`);

  return {
    hireabilityScore,
    hireRecommendation,
    interviewRisk,
    joiningProbability,
    projectAuthenticity,
    roleRelationship,
    interviewQuestions
  };
}

module.exports = {
  generateCandidateIntelligence
};
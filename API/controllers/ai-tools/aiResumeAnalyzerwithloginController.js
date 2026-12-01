const multer = require('multer');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const { GoogleGenAI } = require('@google/genai');
const OpenAI = require('openai');

const MAX_FILE_SIZE = 5 * 1024 * 1024;

// ============================================================
// 1. FILE UPLOAD CONFIGURATION
// ============================================================

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: MAX_FILE_SIZE,
        files: 1
    },

    fileFilter: (req, file, callback) => {
        const extension = (
            file.originalname.split('.').pop() || ''
        ).toLowerCase();

        const validPdf =
            extension === 'pdf' &&
            file.mimetype === 'application/pdf';

        const validDocx =
            extension === 'docx' &&
            file.mimetype ===
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

        if (!validPdf && !validDocx) {
            return callback(
                new Error('Please upload a valid PDF or DOCX resume.')
            );
        }

        callback(null, true);
    }
});

// ============================================================
// 2. AI PROVIDER CONFIGURATION
// ============================================================

const gemini = process.env.GEMINI_API_KEY
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    })
    : null;

const openai = process.env.OPENAI_API_KEY
    ? new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        timeout: 30000,
        maxRetries: 0
    })
    : null;

// ============================================================
// 3. COMMON HELPERS
// ============================================================

function safeArray(value) {
    return Array.isArray(value) ? value : [];
}

function safeObject(value) {
    return value &&
        typeof value === 'object' &&
        !Array.isArray(value)
        ? value
        : {};
}

function safeText(value, maxLength = 3000) {
    if (typeof value === 'string') {
        return value.trim().slice(0, maxLength);
    }

    if (typeof value === 'number') {
        return String(value);
    }

    return '';
}

function safeScore(value) {
    if (
        value === null ||
        value === undefined ||
        value === ''
    ) {
        return null;
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return null;
    }

    return Math.max(
        0,
        Math.min(100, Math.round(number))
    );
}

function firstNonEmpty(...values) {
    for (const value of values) {
        if (
            typeof value === 'string' &&
            value.trim()
        ) {
            return value.trim();
        }
    }

    return '';
}

function normalizeRating(score) {
    if (score === null) {
        return 'Not Evaluated';
    }

    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Fair';

    return 'Needs Improvement';
}

function normalizeScoreObject(
    value,
    fallbackScore = null,
    fallbackSummary = ''
) {
    const item = safeObject(value);

    const score = safeScore(
        item.score !== undefined &&
        item.score !== null
            ? item.score
            : fallbackScore
    );

    return {
        score,

        rating:
            score === null
                ? 'Not Evaluated'
                : (
                    item.rating &&
                    item.rating !== 'Not Evaluated'
                        ? item.rating
                        : normalizeRating(score)
                ),

        summary: firstNonEmpty(
            item.summary,
            fallbackSummary
        )
    };
}

function normalizeStringArray(value) {
    return safeArray(value)
        .map(item => {
            if (typeof item === 'string') {
                return item.trim();
            }

            if (item && typeof item === 'object') {
                return safeText(
                    item.name ||
                    item.title ||
                    item.skill ||
                    item.description
                );
            }

            return '';
        })
        .filter(Boolean);
}

function parseJsonResponse(value) {
    if (!value) {
        throw new Error('AI provider returned an empty response.');
    }

    if (typeof value === 'object') {
        return value;
    }

    let text = String(value).trim();

    text = text
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/, '')
        .trim();

    try {
        return JSON.parse(text);
    } catch (error) {
        const start = text.indexOf('{');
        const end = text.lastIndexOf('}');

        if (start >= 0 && end > start) {
            return JSON.parse(
                text.substring(start, end + 1)
            );
        }

        throw new Error(
            'AI provider returned invalid JSON.'
        );
    }
}

// ============================================================
// 4. EXTRACT TEXT FROM PDF OR DOCX
// ============================================================

async function extractResumeText(file) {
    if (!file || !file.buffer) {
        throw new Error('No resume file was uploaded.');
    }

    const extension = (
        file.originalname.split('.').pop() || ''
    ).toLowerCase();

    let text = '';

    if (extension === 'pdf') {
        try {
            const parsed = await pdfParse(file.buffer);

            text = parsed.text || '';

            console.log('[Resume Analyzer] PDF pages:', parsed.numpages);
            console.log(
                '[Resume Analyzer] Extracted text length:',
                text.length
            );
        } catch (error) {
            console.error(
                '[Resume Analyzer] PDF extraction failed:',
                error.message
            );

            throw new Error(
                'Unable to read this PDF. Please save it as a standard PDF and try again.'
            );
        }
    } else if (extension === 'docx') {
        try {
            const parsed = await mammoth.extractRawText({
                buffer: file.buffer
            });

            text = parsed.value || '';
        } catch (error) {
            console.error(
                '[Resume Analyzer] DOCX extraction failed:',
                error.message
            );

            throw new Error(
                'Unable to read this DOCX file. Please upload a valid Word document.'
            );
        }
    } else {
        throw new Error(
            'Unsupported resume file type. Upload PDF or DOCX.'
        );
    }

    text = text
        .replace(/\u0000/g, '')
        .replace(/\r/g, '\n')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();

    if (text.length < 30) {
        throw new Error(
            'Could not extract enough text from the resume. ' +
            'If this is a scanned PDF, OCR may be required.'
        );
    }

    return text.slice(0, 30000);
}

// ============================================================
// 5. EXTRACT PERSONAL INFORMATION
// ============================================================

function extractPersonalInfo(resumeText = '') {
    const text = String(resumeText);

    const emailMatch = text.match(
        /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
    );

    const phoneMatch = text.match(
        /(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{3,5}\)?[-.\s]?)?\d{5,10}/
    );

    const linkedInMatch = text.match(
        /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[^\s,;]+/i
    );

    const githubMatch = text.match(
        /(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s,;]+/i
    );

    const portfolioMatch = text.match(
        /(?:https?:\/\/)?(?:www\.)?[\w.-]+\.(?:com|in|dev|io|me)\/?[^\s,;]*/i
    );

    const lines = text
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean);

    let fullName = '';

    if (lines.length) {
        const candidate = lines[0];

        const looksLikeHeading =
            candidate.length <= 70 &&
            !/@|https?:\/\/|linkedin|github/i.test(candidate) &&
            !/\d{3,}/.test(candidate);

        if (looksLikeHeading) {
            fullName = candidate;
        }
    }

    return {
        fullName,
        email: emailMatch ? emailMatch[0] : '',
        phone: phoneMatch ? phoneMatch[0].trim() : '',
        location: '',
        linkedIn: linkedInMatch ? linkedInMatch[0] : '',
        gitHub: githubMatch ? githubMatch[0] : '',
        portfolio: portfolioMatch ? portfolioMatch[0] : ''
    };
}

function mergePersonalInfo(extracted = {}, aiInfo = {}) {
    return {
        fullName: firstNonEmpty(
            extracted.fullName,
            aiInfo.fullName
        ),

        email: firstNonEmpty(
            extracted.email,
            aiInfo.email
        ),

        phone: firstNonEmpty(
            extracted.phone,
            aiInfo.phone
        ),

        location: firstNonEmpty(
            extracted.location,
            aiInfo.location
        ),

        linkedIn: firstNonEmpty(
            extracted.linkedIn,
            aiInfo.linkedIn
        ),

        gitHub: firstNonEmpty(
            extracted.gitHub,
            aiInfo.gitHub,
            aiInfo.github
        ),

        portfolio: firstNonEmpty(
            extracted.portfolio,
            aiInfo.portfolio
        )
    };
}

// ============================================================
// 6. NORMALIZE WORK EXPERIENCE
// ============================================================

function normalizeWorkExperience(value) {
    return safeArray(value).map(item => {
        const experience = safeObject(item);

        return {
            company: safeText(experience.company, 200),

            jobTitle: firstNonEmpty(
                experience.jobTitle,
                experience.title,
                experience.position
            ),

            startDate: safeText(experience.startDate, 50),

            endDate: safeText(experience.endDate, 50),

            description: safeText(
                experience.description,
                3000
            ),

            responsibilities: normalizeStringArray(
                experience.responsibilities
            ),

            technologies: normalizeStringArray(
                experience.technologies ||
                experience.technologiesUsed ||
                experience.technicalSkills
            ),

            achievements: normalizeStringArray(
                experience.achievements
            )
        };
    });
}

// ============================================================
// 7. NORMALIZE EDUCATION
// ============================================================

function normalizeEducation(value) {
    return safeArray(value).map(item => {
        const education = safeObject(item);

        return {
            qualification: firstNonEmpty(
                education.qualification,
                education.degree,
                education.course
            ),

            institution: firstNonEmpty(
                education.institution,
                education.school,
                education.university
            ),

            fieldOfStudy: firstNonEmpty(
                education.fieldOfStudy,
                education.specialization
            ),

            startDate: safeText(education.startDate, 50),

            endDate: safeText(
                education.endDate ||
                education.graduationYear,
                50
            ),

            grade: safeText(
                education.grade ||
                education.cgpa ||
                education.percentage,
                50
            )
        };
    });
}

// ============================================================
// 8. NORMALIZE PROJECTS
// ============================================================

function normalizeProjects(value) {
    return safeArray(value).map(item => {
        const project = safeObject(item);

        return {
            name: firstNonEmpty(
                project.name,
                project.title
            ),

            description: safeText(
                project.description,
                3000
            ),

            technologies: normalizeStringArray(
                project.technologies ||
                project.techStack ||
                project.technicalSkills
            ),

            impact: safeText(project.impact, 1000),

            url: safeText(
                project.url ||
                project.link,
                500
            )
        };
    });
}

// ============================================================
// 9. NORMALIZE CERTIFICATIONS
// ============================================================

function normalizeCertifications(value) {
    return safeArray(value).map(item => {
        if (typeof item === 'string') {
            return {
                name: item,
                issuer: '',
                date: ''
            };
        }

        const certification = safeObject(item);

        return {
            name: firstNonEmpty(
                certification.name,
                certification.title
            ),

            issuer: firstNonEmpty(
                certification.issuer,
                certification.organization,
                certification.provider
            ),

            date: firstNonEmpty(
                certification.date,
                certification.completionDate,
                certification.year
            )
        };
    });
}

// ============================================================
// 10. NORMALIZE RECOMMENDATIONS
// ============================================================

function normalizeRecommendations(value) {
    return safeArray(value)
        .slice(0, 10)
        .map(item => {
            if (typeof item === 'string') {
                return {
                    title: item,
                    description: item,
                    priority: 'Medium',
                    category: 'General',
                    action: ''
                };
            }

            const recommendation = safeObject(item);

            const priority = [
                'High',
                'Medium',
                'Low'
            ].includes(recommendation.priority)
                ? recommendation.priority
                : 'Medium';

            return {
                title: firstNonEmpty(
                    recommendation.title,
                    recommendation.issue,
                    recommendation.category,
                    'Resume improvement'
                ),

                description: firstNonEmpty(
                    recommendation.description,
                    recommendation.recommendation,
                    recommendation.reason,
                    recommendation.details
                ),

                priority,

                category: firstNonEmpty(
                    recommendation.category,
                    'General'
                ),

                action: firstNonEmpty(
                    recommendation.action,
                    recommendation.suggestedAction
                )
            };
        });
}

// ============================================================
// 11. NORMALIZE THE COMPLETE REPORT
// ============================================================

function normalizeReport(report = {}, jobDescription = '') {
    report = safeObject(report);

    const scores = safeObject(report.scores);

    const atsCompatibility = safeObject(
        report.atsCompatibility
    );

    const atsAnalysis = safeObject(
        report.atsCompatibilityAnalysis
    );

    const professionalSummary = safeObject(
        report.professionalSummary
    );

    const qualityAnalysis = safeObject(
        report.resumeQualityAnalysis ||
        report.resumeQuality
    );

    const educationAnalysis = safeObject(
        report.educationAnalysis
    );

    const projectsAnalysis = safeObject(
        report.projectsAnalysis
    );

    const certificationsTraining = safeObject(
        report.certificationsTraining
    );

    const keywordAnalysis = safeObject(
        report.keywordAnalysis
    );

    const workExperience = normalizeWorkExperience(
        report.workExperience
    );

    const education = normalizeEducation(
        report.education
    );

    const projects = normalizeProjects(
        report.projects
    );

    const certifications = normalizeCertifications(
        report.certifications?.length
            ? report.certifications
            : certificationsTraining.certifications
    );

    const jobDescriptionProvided =
        typeof jobDescription === 'string' &&
        jobDescription.trim().length > 0;

    const resumeQualityScore = safeScore(
        report.resumeQualityScore ??
        scores.resumeQuality?.score
    );

    const atsScore = safeScore(
        atsCompatibility.score ??
        atsAnalysis.score ??
        scores.atsCompatibility?.score
    );

    const jobMatchScore = jobDescriptionProvided
        ? safeScore(
            report.jobMatchScore ??
            scores.jobMatch?.score
        )
        : null;

    const skillsMatchScore = safeScore(
        report.skillsMatchScore ??
        scores.skillsMatch?.score
    );

    const experienceMatchScore = safeScore(
        report.experienceMatchScore ??
        scores.experienceMatch?.score
    );

    const educationMatchScore = safeScore(
        report.educationMatchScore ??
        scores.educationMatch?.score
    );

    const normalizedScores = {
        atsCompatibility: normalizeScoreObject(
            scores.atsCompatibility,
            atsScore,
            atsCompatibility.summary
        ),

        resumeQuality: normalizeScoreObject(
            scores.resumeQuality,
            resumeQualityScore,
            qualityAnalysis.overallAssessment
        ),

        jobMatch: normalizeScoreObject(
            scores.jobMatch,
            jobMatchScore,
            report.jobMatchSummary
        ),

        skillsMatch: normalizeScoreObject(
            scores.skillsMatch,
            skillsMatchScore
        ),

        experienceMatch: normalizeScoreObject(
            scores.experienceMatch,
            experienceMatchScore
        ),

        educationMatch: normalizeScoreObject(
            scores.educationMatch,
            educationMatchScore
        )
    };

    const keywordMatched = normalizeStringArray(
        keywordAnalysis.matched ||
        keywordAnalysis.matchedKeywords
    );

    const keywordMissing = normalizeStringArray(
        keywordAnalysis.missing ||
        keywordAnalysis.missingKeywords
    );

    const keywordPartial = normalizeStringArray(
        keywordAnalysis.partial ||
        keywordAnalysis.partialKeywords
    );

    const normalizedRecommendations =
        normalizeRecommendations(report.recommendations);

    return {
        ...report,

        analysisMethod:
            report.analysisMethod || 'ai',

        score: safeScore(
            report.score ?? resumeQualityScore
        ),

        atsCompatibility: {
            ...atsCompatibility,
            score: atsScore,
            rating: normalizeRating(atsScore),

            summary: firstNonEmpty(
                atsCompatibility.summary,
                atsAnalysis.overallAssessment
            )
        },

        atsCompatibilityAnalysis: {
            ...atsAnalysis,

            score: atsScore,

            overallAssessment: firstNonEmpty(
                atsAnalysis.overallAssessment,
                atsCompatibility.summary
            ),

            formattingIssues: normalizeStringArray(
                atsAnalysis.formattingIssues
            ),

            sectionIssues: normalizeStringArray(
                atsAnalysis.sectionIssues
            ),

            keywordIssues: normalizeStringArray(
                atsAnalysis.keywordIssues
            ),

            parsingRisks: normalizeStringArray(
                atsAnalysis.parsingRisks
            ),

            missingSections: normalizeStringArray(
                atsAnalysis.missingSections
            ),

            strengths: normalizeStringArray(
                atsAnalysis.strengths
            ),

            recommendations: normalizeStringArray(
                atsAnalysis.recommendations
            )
        },

        scores: normalizedScores,

        resumeQualityScore,

        resumeQualityAnalysis: {
            ...qualityAnalysis,

            score: resumeQualityScore,

            overallAssessment: firstNonEmpty(
                qualityAnalysis.overallAssessment,
                qualityAnalysis.summary
            ),

            strengths: normalizeStringArray(
                qualityAnalysis.strengths
            ),

            issues: normalizeStringArray(
                qualityAnalysis.issues ||
                qualityAnalysis.qualityIssues
            ),

            recommendations: normalizeStringArray(
                qualityAnalysis.recommendations
            )
        },

        professionalSummary: {
            ...professionalSummary,

            currentSummary: firstNonEmpty(
                professionalSummary.currentSummary,
                professionalSummary.originalSummary,
                report.summary
            ),

            suggestedSummary: firstNonEmpty(
                professionalSummary.suggestedSummary,
                professionalSummary.improvedSummary
            ),

            evaluation: normalizeStringArray(
                professionalSummary.evaluation
            ),

            strengths: normalizeStringArray(
                professionalSummary.strengths
            ),

            improvements: normalizeStringArray(
                professionalSummary.improvements
            )
        },

        workExperience,

        education,

        educationAnalysis: {
            ...educationAnalysis,

            overallAssessment: safeText(
                educationAnalysis.overallAssessment
            ),

            strengths: normalizeStringArray(
                educationAnalysis.strengths
            ),

            recommendations: normalizeStringArray(
                educationAnalysis.recommendations
            ),

            missingRequirements: normalizeStringArray(
                educationAnalysis.missingRequirements
            )
        },

        projects,

        projectsAnalysis: {
            ...projectsAnalysis,

            totalProjects: projects.length,

            strengths: normalizeStringArray(
                projectsAnalysis.strengths
            ),

            gaps: normalizeStringArray(
                projectsAnalysis.gaps
            ),

            recommendations: normalizeStringArray(
                projectsAnalysis.recommendations
            )
        },

        certifications,

        certificationsTraining: {
            ...certificationsTraining,

            totalCertifications: certifications.length,

            certifications,

            recommendations: normalizeStringArray(
                certificationsTraining.recommendations
            ),

            missingRecommendedCertifications:
                normalizeStringArray(
                    certificationsTraining
                        .missingRecommendedCertifications
                )
        },

        detectedSkills: normalizeStringArray(
            report.detectedSkills
        ),

        preferredSkills: normalizeStringArray(
            report.preferredSkills
        ),

        missingSkills: normalizeStringArray(
            report.missingSkills
        ),

        skillsRequiringEvidence: normalizeStringArray(
            report.skillsRequiringEvidence
        ),

        keywordAnalysis: {
            matched: jobDescriptionProvided
                ? keywordMatched
                : [],

            missing: jobDescriptionProvided
                ? keywordMissing
                : [],

            partial: jobDescriptionProvided
                ? keywordPartial
                : [],

            status: jobDescriptionProvided
                ? 'evaluated'
                : 'job-description-required',

            message: jobDescriptionProvided
                ? 'Keywords compared with the supplied job description.'
                : 'Add a job description to calculate job-specific keyword matches.'
        },

        strengths: normalizeStringArray(
            report.strengths
        ),

        recommendations: normalizedRecommendations,

        jobMatchScore,

        jobMatchSummary: jobDescriptionProvided
            ? firstNonEmpty(
                report.jobMatchSummary,
                normalizedScores.jobMatch.summary
            )
            : 'Add a job description to calculate a job-specific match score.'
    };
}

// ============================================================
// 12. BUILD THE AI ANALYSIS PROMPT
// ============================================================

function buildPrompt({
    targetRole,
    experienceLevel,
    preferredSkills,
    jobDescription,
    resumeText
}) {
    const jobDescriptionProvided =
        Boolean(jobDescription && jobDescription.trim());

    return `
You are FindlyJob AI Resume Analyzer.

Analyze the candidate's resume carefully. Do not merely extract the
resume text. Evaluate its quality, evidence, clarity, and relevance.

CANDIDATE TARGET ROLE:
${targetRole || 'Not specified'}

EXPERIENCE LEVEL:
${experienceLevel || 'Not specified'}

PREFERRED SKILLS:
${JSON.stringify(preferredSkills || [])}

JOB DESCRIPTION:
${jobDescriptionProvided
    ? jobDescription
    : 'Not supplied. Do not calculate job-specific scores or keyword matches.'}

RESUME TEXT:
${resumeText}

REQUIRED OUTPUT:

Return exactly one valid JSON object with these fields:

{
  "analysisMethod": "ai",
  "summary": "Overall assessment of the resume",
  "targetRole": "${targetRole || 'Not specified'}",
  "score": 0,

  "personalInfo": {
    "fullName": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedIn": "",
    "gitHub": "",
    "portfolio": ""
  },

  "professionalSummary": {
    "currentSummary": "",
    "suggestedSummary": "",
    "evaluation": [],
    "strengths": [],
    "improvements": []
  },

  "resumeQualityScore": 0,

  "resumeQualityAnalysis": {
    "overallAssessment": "",
    "strengths": [],
    "issues": [],
    "recommendations": []
  },

  "atsCompatibility": {
    "score": 0,
    "summary": ""
  },

  "atsCompatibilityAnalysis": {
    "score": 0,
    "overallAssessment": "",
    "formattingIssues": [],
    "sectionIssues": [],
    "keywordIssues": [],
    "parsingRisks": [],
    "missingSections": [],
    "strengths": [],
    "recommendations": []
  },

  "scores": {
    "atsCompatibility": {
      "score": 0,
      "rating": "",
      "summary": ""
    },
    "resumeQuality": {
      "score": 0,
      "rating": "",
      "summary": ""
    },
    "jobMatch": {
      "score": null,
      "rating": "Not Evaluated",
      "summary": ""
    },
    "skillsMatch": {
      "score": null,
      "rating": "Not Evaluated",
      "summary": ""
    },
    "experienceMatch": {
      "score": null,
      "rating": "Not Evaluated",
      "summary": ""
    },
    "educationMatch": {
      "score": null,
      "rating": "Not Evaluated",
      "summary": ""
    }
  },

  "workExperience": [
    {
      "company": "",
      "jobTitle": "",
      "startDate": "",
      "endDate": "",
      "description": "",
      "responsibilities": [],
      "technologies": [],
      "achievements": []
    }
  ],

  "detectedSkills": [],
  "preferredSkills": [],
  "missingSkills": [],
  "skillsRequiringEvidence": [],

  "education": [
    {
      "qualification": "",
      "institution": "",
      "fieldOfStudy": "",
      "startDate": "",
      "endDate": "",
      "grade": ""
    }
  ],

  "educationAnalysis": {
    "overallAssessment": "",
    "strengths": [],
    "recommendations": [],
    "missingRequirements": []
  },

  "projects": [
    {
      "name": "",
      "description": "",
      "technologies": [],
      "impact": "",
      "url": ""
    }
  ],

  "projectsAnalysis": {
    "strengths": [],
    "gaps": [],
    "recommendations": []
  },

  "certifications": [
    {
      "name": "",
      "issuer": "",
      "date": ""
    }
  ],

  "certificationsTraining": {
    "recommendations": [],
    "missingRecommendedCertifications": []
  },

  "keywordAnalysis": {
    "matched": [],
    "missing": [],
    "partial": []
  },

  "jobMatchScore": null,
  "jobMatchSummary": "",

  "skillsMatchScore": null,
  "experienceMatchScore": null,
  "educationMatchScore": null,

  "strengths": [],

  "recommendations": [
    {
      "title": "",
      "description": "",
      "priority": "Medium",
      "category": "",
      "action": ""
    }
  ]
}

ANALYSIS RULES:

1. Evaluate the resume; do not simply copy its contents.

2. Resume Quality Score must be an integer from 0 to 100.
   Assess clarity, organization, completeness, specificity, and
   evidence of accomplishments.

3. ATS Compatibility Score is an estimate based on the available
   document text and visible structure. Do not claim that a real ATS
   system was tested or that the original document's layout was fully
   verified from extracted text alone.

4. Do not calculate jobMatchScore when no job description is supplied.
   Set it to null and explain why.

5. When a job description is supplied, calculate a job-specific
   match score and identify matched, missing, and partial keywords.

6. SkillsMatchScore, experienceMatchScore, and educationMatchScore
   must be null when there is insufficient evidence to calculate them.

7. Do not claim a skill is missing if the resume clearly demonstrates it.

8. Never invent companies, degrees, dates, skills, certifications,
   achievements, metrics, or years of experience.

9. For suggestedSummary, rewrite the candidate's summary using only
   facts supported by the resume. If no original summary exists,
   generate one using verified resume details.

10. Every recommendation must explain a practical improvement.
    Use High, Medium, or Low priority.

11. Keep recommendations to a maximum of 10.

12. Return empty arrays when no relevant items are found.

13. Return valid JSON only. Do not return Markdown or commentary.
`;
}

// ============================================================
// 13. GEMINI PROVIDER
// ============================================================

async function analyzeWithGemini(prompt) {
    if (!gemini) {
        throw new Error('Gemini API is not configured.');
    }

    const model =
        process.env.GEMINI_MODEL || 'gemini-3-flash-preview';

    const response = await gemini.models.generateContent({
        model,
        contents: prompt,

        config: {
            responseMimeType: 'application/json',
            temperature: 0.2,
            maxOutputTokens: 7000
        }
    });

    if (!response.text) {
        throw new Error(
            'Gemini returned an empty response.'
        );
    }

    return parseJsonResponse(response.text);
}

// ============================================================
// 14. OPENAI PROVIDER
// ============================================================

async function analyzeWithOpenAI(prompt) {
    if (!openai) {
        throw new Error('OpenAI API is not configured.');
    }

    const model = process.env.OPENAI_MODEL;

    if (!model) {
        throw new Error(
            'OPENAI_MODEL is not configured.'
        );
    }

    const response = await openai.chat.completions.create({
        model,

        messages: [
            {
                role: 'system',
                content:
                    'You are FindlyJob AI Resume Analyzer. ' +
                    'Analyze resume evidence carefully and return valid JSON only.'
            },
            {
                role: 'user',
                content: prompt
            }
        ],

        response_format: {
            type: 'json_object'
        },

        temperature: 0.2,
        max_completion_tokens: 7000
    });

    const content =
        response.choices?.[0]?.message?.content;

    if (!content) {
        throw new Error(
            'OpenAI returned an empty response.'
        );
    }

    return parseJsonResponse(content);
}

// ============================================================
// 15. RULE-BASED FALLBACK
// ============================================================

function analyzeResumeWithoutAI({
    resumeText,
    targetRole,
    experienceLevel,
    preferredSkills,
    jobDescription,
    personalInfo
}) {
    const text = String(resumeText || '');
    const lowerText = text.toLowerCase();

    const hasSummary =
        /\b(professional summary|summary|profile|objective)\b/i
            .test(text);

    const hasExperience =
        /\b(experience|employment history|work history)\b/i
            .test(text);

    const hasEducation =
        /\b(education|academic qualification|qualification)\b/i
            .test(text);

    const hasProjects =
        /\b(projects|personal projects|academic projects)\b/i
            .test(text);

    const hasSkills =
        /\b(skills|technical skills|core competencies|technologies)\b/i
            .test(text);

    const hasContact =
        Boolean(
            personalInfo?.email ||
            personalInfo?.phone
        );

    const qualityCriteria = [
        hasContact,
        hasSummary,
        hasExperience,
        hasEducation,
        hasProjects,
        hasSkills
    ];

    const qualityScore = Math.round(
        qualityCriteria.filter(Boolean).length /
        qualityCriteria.length * 100
    );

    const atsScore = Math.round(
        (
            Number(hasContact) +
            Number(hasSummary) +
            Number(hasExperience) +
            Number(hasEducation) +
            Number(hasSkills)
        ) / 5 * 100
    );

    const skillUniverse = [
        'javascript',
        'typescript',
        'angular',
        'react',
        'node.js',
        'nodejs',
        'express',
        'python',
        'java',
        'mysql',
        'postgresql',
        'mongodb',
        'html',
        'css',
        'bootstrap',
        'git',
        'docker',
        'aws',
        'azure',
        'figma',
        'rest api',
        'restful api',
        'communication',
        'leadership',
        'problem solving'
    ];

    const detectedSkills = skillUniverse.filter(
        skill => lowerText.includes(skill)
    );

    const requestedSkills = [
        ...new Set([
            ...normalizeStringArray(preferredSkills),
            ...extractKeywords(jobDescription || '')
        ])
    ];

    const missingSkills = jobDescription
        ? requestedSkills.filter(skill =>
            !lowerText.includes(skill.toLowerCase())
        )
        : [];

    const matchedKeywords = jobDescription
        ? requestedSkills.filter(skill =>
            lowerText.includes(skill.toLowerCase())
        )
        : [];

    const missingSections = [];

    if (!hasSummary) {
        missingSections.push(
            'Professional summary was not detected.'
        );
    }

    if (!hasExperience) {
        missingSections.push(
            'Work experience section was not detected.'
        );
    }

    if (!hasEducation) {
        missingSections.push(
            'Education section was not detected.'
        );
    }

    const recommendations = [];

    if (!hasSummary) {
        recommendations.push({
            title: 'Add a professional summary',

            description:
                'A professional summary section was not detected in the extracted resume text.',

            priority: 'High',

            category: 'Professional Summary',

            action:
                'Add a short summary based on your actual experience, skills, and target role.'
        });
    }

    if (!hasExperience) {
        recommendations.push({
            title: 'Clarify work experience',

            description:
                'A work experience heading was not detected.',

            priority: 'High',

            category: 'Work Experience',

            action:
                'Add your relevant employment history, dates, responsibilities, and genuine achievements.'
        });
    }

    if (!hasEducation) {
        recommendations.push({
            title: 'Include education details',

            description:
                'An education section was not detected.',

            priority: 'Medium',

            category: 'Education',

            action:
                'Add relevant qualifications, institutions, and graduation dates.'
        });
    }

    if (!hasProjects) {
        recommendations.push({
            title: 'Consider adding relevant projects',

            description:
                'A project section was not detected.',

            priority: 'Medium',

            category: 'Projects',

            action:
                'Include relevant personal, academic, or professional projects when applicable.'
        });
    }

    if (!hasSkills) {
        recommendations.push({
            title: 'Improve skills visibility',

            description:
                'A dedicated skills section was not detected.',

            priority: 'Medium',

            category: 'Skills',

            action:
                'Add a concise skills section containing technologies and abilities you can substantiate.'
        });
    }

    const wordCount = text.split(/\s+/).filter(Boolean).length;

    if (wordCount < 100) {
        recommendations.push({
            title: 'Review resume completeness',

            description:
                'The extracted resume text is unusually short.',

            priority: 'High',

            category: 'Resume Quality',

            action:
                'Check that all pages were uploaded and that the document text was extracted correctly.'
        });
    }

    return {
        analysisMethod: 'rule-based',

        summary:
            'This report uses basic document checks because AI providers were unavailable. ' +
            'It does not represent a complete semantic resume analysis.',

        score: qualityScore,

        targetRole,
        experienceLevel,

        personalInfo: safeObject(personalInfo),

        professionalSummary: {
            currentSummary: '',
            suggestedSummary: '',
            evaluation: [],
            strengths: [],
            improvements: []
        },

        resumeQualityScore: qualityScore,

        resumeQualityAnalysis: {
            overallAssessment:
                'This is a rule-based completeness estimate, not an AI evaluation of writing quality.',

            strengths: [],

            issues: missingSections,

            recommendations: recommendations.map(
                item => item.description
            )
        },

        atsCompatibility: {
            score: atsScore,

            summary:
                'This is a basic text-section estimate. Actual ATS parsing and layout compatibility were not tested.'
        },

        atsCompatibilityAnalysis: {
            score: atsScore,

            overallAssessment:
                'Only basic text and section-presence checks were performed.',

            formattingIssues: [],

            sectionIssues: missingSections,

            keywordIssues: [],

            parsingRisks: [],

            missingSections,

            strengths: [],

            recommendations: []
        },

        scores: {
            atsCompatibility: {
                score: atsScore,
                rating: normalizeRating(atsScore),
                summary:
                    'Basic section-presence estimate only.'
            },

            resumeQuality: {
                score: qualityScore,
                rating: normalizeRating(qualityScore),
                summary:
                    'Rule-based completeness estimate.'
            },

            jobMatch: {
                score: null,
                rating: 'Not Evaluated',
                summary: ''
            },

            skillsMatch: {
                score: null,
                rating: 'Not Evaluated',
                summary: ''
            },

            experienceMatch: {
                score: null,
                rating: 'Not Evaluated',
                summary: ''
            },

            educationMatch: {
                score: null,
                rating: 'Not Evaluated',
                summary: ''
            }
        },

        workExperience: [],

        detectedSkills,

        preferredSkills: normalizeStringArray(
            preferredSkills
        ),

        missingSkills,

        skillsRequiringEvidence: [],

        education: [],

        educationAnalysis: {
            overallAssessment: '',
            strengths: [],
            recommendations: [],
            missingRequirements: []
        },

        projects: [],

        projectsAnalysis: {
            strengths: [],
            gaps: [],
            recommendations: []
        },

        certifications: [],

        certificationsTraining: {
            recommendations: [],
            missingRecommendedCertifications: []
        },

        keywordAnalysis: {
            matched: jobDescription
                ? matchedKeywords
                : [],

            missing: jobDescription
                ? missingSkills
                : [],

            partial: [],

            status: jobDescription
                ? 'evaluated'
                : 'job-description-required',

            message: jobDescription
                ? 'Basic keyword overlap only; semantic matching was not performed.'
                : 'Add a job description to calculate job-specific keyword matches.'
        },

        jobMatchScore: null,

        jobMatchSummary:
            'A semantic job-match score was not calculated by the rule-based fallback.',

        skillsMatchScore: null,

        experienceMatchScore: null,

        educationMatchScore: null,

        strengths: [],

        recommendations: recommendations.slice(0, 10),

        documentStats: {
            wordCount
        }
    };
}

function extractKeywords(text) {
    if (!text) return [];

    const stopWords = new Set([
        'and', 'the', 'for', 'with', 'you', 'your',
        'are', 'our', 'will', 'have', 'has', 'from',
        'that', 'this', 'into', 'who', 'what', 'when',
        'where', 'how', 'can', 'must', 'should', 'not',
        'all', 'any', 'per', 'job', 'role', 'work',
        'years', 'year', 'experience', 'required',
        'preferred', 'responsibilities', 'skills'
    ]);

    const words = text
        .toLowerCase()
        .match(/[a-z][a-z0-9+#.]{1,30}/g) || [];

    return [
        ...new Set(
            words.filter(word =>
                !stopWords.has(word) &&
                word.length > 2
            )
        )
    ].slice(0, 100);
}

// ============================================================
// 16. MAIN REST API CONTROLLER
// ============================================================

const analyzeResumeLogin = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a PDF or DOCX resume.'
            });
        }

        const targetRole = String(
            req.body.targetRole || ''
        ).trim().slice(0, 150);

        const experienceLevel = String(
            req.body.experienceLevel || ''
        ).trim().slice(0, 50);

        const jobDescription = String(
            req.body.jobDescription || ''
        ).trim().slice(0, 12000);

        if (!targetRole) {
            return res.status(400).json({
                success: false,
                message: 'Please select a target job role.'
            });
        }

        let preferredSkills;

        try {
            preferredSkills = JSON.parse(
                req.body.preferredSkills || '[]'
            );
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: 'Preferred skills must be valid JSON.'
            });
        }

        if (
            !Array.isArray(preferredSkills) ||
            preferredSkills.length > 50 ||
            !preferredSkills.every(
                skill => typeof skill === 'string'
            )
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid preferred skills.'
            });
        }

        preferredSkills = preferredSkills
            .map(skill => skill.trim().slice(0, 80))
            .filter(Boolean);

        // --------------------------------------------
        // Extract resume text
        // --------------------------------------------

        const resumeText = await extractResumeText(req.file);

        const extractedPersonalInfo =
            extractPersonalInfo(resumeText);

        // --------------------------------------------
        // Build analysis prompt
        // --------------------------------------------

        const prompt = buildPrompt({
            targetRole,
            experienceLevel,
            preferredSkills,
            jobDescription,
            resumeText
        });

        // --------------------------------------------
        // Configure provider order
        // --------------------------------------------

        const primaryProvider = (
            process.env.AI_PRIMARY_PROVIDER || 'gemini'
        ).toLowerCase();

        const providers = primaryProvider === 'openai'
            ? [
                ['openai', analyzeWithOpenAI],
                ['gemini', analyzeWithGemini]
            ]
            : [
                ['gemini', analyzeWithGemini],
                ['openai', analyzeWithOpenAI]
            ];

        let rawReport = null;
        let usedProvider = null;
        let lastProviderError = null;

        // --------------------------------------------
        // Try the configured AI providers
        // --------------------------------------------

        for (const [providerName, analyze] of providers) {
            try {
                if (
                    providerName === 'gemini' &&
                    !gemini
                ) {
                    continue;
                }

                if (
                    providerName === 'openai' &&
                    !openai
                ) {
                    continue;
                }

                console.log(
                    `[Resume Analyzer] Trying ${providerName}`
                );

                rawReport = await analyze(prompt);

                usedProvider = providerName;

                console.log(
                    `[Resume Analyzer] ${providerName} succeeded`
                );

                break;
            } catch (error) {
                lastProviderError = error;

                console.error(
                    `[Resume Analyzer] ${providerName} failed:`,
                    String(
                        error.message || ''
                    ).slice(0, 250)
                );
            }
        }

        // --------------------------------------------
        // Fallback if all providers fail
        // --------------------------------------------

        let analysisMethod = 'ai';
        let report;

        if (rawReport) {
            report = normalizeReport(
                rawReport,
                jobDescription
            );
        } else {
            console.warn(
                '[Resume Analyzer] AI providers failed. ' +
                'Using rule-based fallback.',
                String(
                    lastProviderError?.message || ''
                ).slice(0, 200)
            );

            report = analyzeResumeWithoutAI({
                resumeText,
                targetRole,
                experienceLevel,
                preferredSkills,
                jobDescription,
                personalInfo: extractedPersonalInfo
            });

            usedProvider = 'nodejs';
            analysisMethod = 'rule-based';
        }

        // --------------------------------------------
        // Merge extracted personal information
        // --------------------------------------------

        report.personalInfo = mergePersonalInfo(
            extractedPersonalInfo,
            report.personalInfo
        );

        // --------------------------------------------
        // Set request context
        // --------------------------------------------

        report.targetRole = targetRole;
        report.experienceLevel = experienceLevel;
        report.preferredSkills = preferredSkills;
        report.fileName = req.file.originalname;
        report.analysisMethod = analysisMethod;

        // --------------------------------------------
        // Do not expose a job-match score without a JD
        // --------------------------------------------

        if (!jobDescription) {
            report.jobMatchScore = null;

            report.jobMatchSummary =
                'Add a job description to calculate a job-specific match score.';

            report.scores.jobMatch = {
                score: null,
                rating: 'Not Evaluated',
                summary: report.jobMatchSummary
            };

            report.keywordAnalysis = {
                matched: [],
                missing: [],
                partial: [],
                status: 'job-description-required',
                message: report.jobMatchSummary
            };
        }

        // --------------------------------------------
        // Final response
        // --------------------------------------------

        return res.status(200).json({
            success: true,

            message: analysisMethod === 'rule-based'
                ? 'Resume analyzed using basic rules because AI providers were unavailable.'
                : 'Resume analyzed successfully.',

            provider: usedProvider,

            result: {
                ...report,

                personalInfo: report.personalInfo,

                targetRole,

                experienceLevel,

                preferredSkills,

                fileName: req.file.originalname,

                analysisMethod
            }
        });
    } catch (error) {
        console.error(
            '[Resume Analyzer] Request failed:',
            error.stack || error.message
        );

        const errorMessage = String(
            error.message || ''
        );

        const clientError =
            /Could not extract enough text|readable PDF|Unsupported resume file type|valid PDF or DOCX|No resume file/i
                .test(errorMessage);

        return res.status(
            clientError ? 400 : 500
        ).json({
            success: false,

            message: clientError
                ? errorMessage
                : 'Unable to analyze the resume right now. Please try again shortly.'
        });
    }
};

// ============================================================
// 17. EXPORT
// ============================================================

module.exports = {
    upload,
    analyzeResumeLogin
};

const path = require('path');
const crypto = require('crypto');

const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const DB = require('../../config/db');

// const {
//     analyzeSkillGapText
// } = require('../../services/resumeAnalyzerService');


/**
 * Extract resume text from PDF / DOCX
 */
async function extractResumeText(file) {

    if (!file || !file.buffer) {
        throw new Error('Resume file buffer is missing');
    }

    const extension = path
        .extname(file.originalname)
        .toLowerCase();

    let resumeText = '';

    if (extension === '.pdf') {

        const parsedPdf = await pdfParse(file.buffer);

        resumeText = parsedPdf.text || '';

    } else if (extension === '.docx') {

        const result = await mammoth.extractRawText({
            buffer: file.buffer
        });

        resumeText = result.value || '';

    } else {

        throw new Error('Unsupported file format');
    }

    return resumeText
        .replace(/\r/g, '\n')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

const { GoogleGenAI } = require('@google/genai');
const OpenAI = require('openai');

const {
    searchYouTubeVideos
} = require("../../services/youtubeService");


// ======================================================
// INITIALIZE GEMINI
// ======================================================

const gemini = process.env.GEMINI_API_KEY
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    })
    : null;


// ======================================================
// INITIALIZE OPENAI
// ======================================================

const openai = process.env.OPENAI_API_KEY
    ? new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        timeout: 30000,
        maxRetries: 0
    })
    : null;


// ======================================================
// PARSE AI JSON RESPONSE
// ======================================================

function parseJsonResponse(content) {

    if (!content) {
        throw new Error('AI returned an empty response.');
    }

    let text = typeof content === 'string'
        ? content
        : String(content);

    text = text
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();

    try {

        return JSON.parse(text);

    } catch (error) {

        throw new Error(
            'Unable to parse AI JSON response: ' + error.message
        );

    }
}


// ======================================================
// GEMINI ANALYSIS
// ======================================================

async function analyzeWithGemini(prompt) {

    if (!gemini) {
        throw new Error('Gemini API key is missing.');
    }

    const response = await gemini.models.generateContent({

        model: process.env.GEMINI_MODEL || 'gemini-3-flash-preview',

        contents: prompt,

        config: {
            responseMimeType: 'application/json',
            temperature: 0.2,
            maxOutputTokens: 7000
        }

    });

    return parseJsonResponse(response.text);
}


// ======================================================
// OPENAI ANALYSIS
// ======================================================

async function analyzeWithOpenAI(prompt) {

    if (!openai) {
        throw new Error('OpenAI API key is missing.');
    }

    const response = await openai.chat.completions.create({

        model: process.env.OPENAI_MODEL,

        messages: [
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
        response.choices[0]?.message?.content;

    return parseJsonResponse(content);
}


// ======================================================
// BUILD SKILL GAP PROMPT
// ======================================================

function buildSkillGapPrompt({
    resumeText,
    targetRole = '',
    experienceLevel = ''
}) {

    return `
You are FindlyJob AI Skill Gap Analyzer.

Analyze the candidate's resume and evaluate their skills against
the realistic industry requirements of their target professional role.

RESUME TEXT:
${resumeText}

TARGET ROLE:
${targetRole || 'Infer the most suitable professional role from the resume.'}

EXPERIENCE LEVEL:
${experienceLevel || 'Infer from verified work experience.'}

ANALYSIS RULES:

1. Infer the target role if the user does not provide one.
2. Evaluate skills against realistic requirements for that role.
3. Identify demonstrated skills, partially demonstrated skills,
   and skills not demonstrated in the resume.
4. Do not invent skills, qualifications, experience or achievements.
5. Do not assume a skill is unknown just because it is absent from
   the resume. Use "Not demonstrated in resume".
6. Calculate overallMatch from demonstrated role-relevant skills.
7. Do not calculate a job-description match score.
8. Identify strengths and skills that need improvement.
9. Create a practical learning roadmap.
10. Recommend realistic projects to improve missing skills.
11. Do not invent video URLs. Return an empty URL if uncertain.
12. Do not claim that the candidate completed recommended projects.
13. Learning duration must be a realistic estimate.
14. Keep learning roadmap progress at zero unless completion
    is explicitly supported by the resume.

REQUIRED JSON OUTPUT:

{
    "resumeOverview": {
        "candidateName": "",
        "currentProfile": "",
        "totalExperience": "",
        "targetRole": "",
        "experienceLevel": ""
    },

    "skillGapAnalysis": {
        "overallMatch": 0,
        "matchedSkillsCount": 0,
        "missingSkillsCount": 0,
        "learningDuration": "",
        "strengths": [],
        "matchedSkills": [],
        "missingSkills": [],
        "skillsToImprove": []
    },

    "skillAssessments": [
        {
            "skill": "",
            "assessment": "",
            "recommendedAction": ""
        }
    ],

    "learningRoadmap": {
        "progress": 0,
        "phases": [
            {
                "title": "",
                "description": "",
                "duration": "",
                "skills": [],
                "lessons": [
                    {
                        "title": "",
                        "description": "",
                        "duration": "",
                        "status": "not_started"
                    }
                ]
            }
        ]
    },

    "recommendedVideos": [
        {
            "title": "",
            "platform": "",
            "url": "",
            "skill": ""
        }
    ],

    "recommendedProjects": [
        {
            "title": "",
            "description": "",
            "skills": [],
            "difficulty": "",
            "projectUrl": ""
        }
    ],

    "nextSteps": []
}

FIELD REQUIREMENTS:

resumeOverview:
- Candidate name must come from resume evidence.
- Current profile must reflect actual experience.
- Total experience must not be invented.
- Target role must be inferred or use the supplied role.

skillGapAnalysis:
- overallMatch: integer from 0 to 100.
- matchedSkillsCount: number of matched skills.
- missingSkillsCount: number of missing skills.
- matchedSkills: skills demonstrated in the resume.
- missingSkills: relevant skills not demonstrated.
- skillsToImprove: partially demonstrated or weak skills.
- strengths: candidate's genuine strengths.

skillAssessments:
- Explain the candidate's skill level based on evidence.
- Give a practical recommended action.

learningRoadmap:
- Divide learning into logical phases.
- Include skills, lessons and estimated durations.
- Default lesson status must be not_started.

recommendedVideos:
- Include relevant learning resources.
- Never invent URLs.

recommendedProjects:
- Recommend practical projects for the target role.
- Include skills and difficulty.

nextSteps:
- Give actionable recommendations.

Return exactly one valid JSON object.
Do not return Markdown or explanations outside JSON.
`;
}


// ======================================================
// NORMALIZE SKILL GAP REPORT
// ======================================================

function normalizeSkillGapReport(data = {}) {

    const safeObject = (value) => {

        return value &&
            typeof value === 'object' &&
            !Array.isArray(value)
            ? value
            : {};

    };


    const safeArray = (value) => {

        return Array.isArray(value) ? value : [];

    };


    const safeText = (value) => {

        return value === null || value === undefined
            ? ''
            : String(value).trim();

    };


    const safeScore = (value) => {

        const score = Number(value);

        if (!Number.isFinite(score)) {
            return 0;
        }

        return Math.min(100, Math.max(0, Math.round(score)));

    };


    const normalizeStringArray = (value) => {

        return safeArray(value)

            .map(item => {

                if (typeof item === 'string') {
                    return item.trim();
                }

                if (item && typeof item === 'object') {

                    return safeText(
                        item.name ||
                        item.skill ||
                        item.title ||
                        item.value
                    );

                }

                return '';

            })

            .filter(Boolean);

    };


    const overview = safeObject(data.resumeOverview);

    const analysis = safeObject(data.skillGapAnalysis);

    const roadmap = safeObject(data.learningRoadmap);


    const matchedSkills = normalizeStringArray(
        analysis.matchedSkills
    );

    const missingSkills = normalizeStringArray(
        analysis.missingSkills
    );

    const skillsToImprove = normalizeStringArray(
        analysis.skillsToImprove
    );


    // ==================================================
    // SKILL ASSESSMENTS
    // ==================================================

    const skillAssessments = safeArray(data.skillAssessments)

        .map(item => {

            const assessment = safeObject(item);

            return {

                skill: safeText(assessment.skill),

                assessment: safeText(assessment.assessment),

                recommendedAction: safeText(
                    assessment.recommendedAction
                )

            };

        })

        .filter(item => item.skill);


    // ==================================================
    // LEARNING ROADMAP
    // ==================================================

    const phases = safeArray(roadmap.phases)

        .map(phase => {

            const phaseData = safeObject(phase);

            const lessons = safeArray(phaseData.lessons)

                .map(lesson => {

                    const lessonData = safeObject(lesson);

                    const allowedStatuses = [
                        'not_started',
                        'in_progress',
                        'completed'
                    ];

                    const status = allowedStatuses.includes(
                        lessonData.status
                    )
                        ? lessonData.status
                        : 'not_started';

                    return {

                        title: safeText(lessonData.title),

                        description: safeText(
                            lessonData.description
                        ),

                        duration: safeText(lessonData.duration),

                        status

                    };

                })

                .filter(lesson => lesson.title);


            return {

                title: safeText(phaseData.title),

                description: safeText(phaseData.description),

                duration: safeText(phaseData.duration),

                skills: normalizeStringArray(phaseData.skills),

                lessons

            };

        })

        .filter(phase => phase.title);


    // ==================================================
    // RECOMMENDED VIDEOS
    // ==================================================

    const recommendedVideos = safeArray(data.recommendedVideos)

        .map(video => {

            const item = safeObject(video);

            return {

                title: safeText(item.title),

                platform: safeText(item.platform || 'YouTube'),

                videoId: safeText(item.videoId),

                url: safeText(item.url),

                embedUrl: safeText(item.embedUrl),

                thumbnail: safeText(item.thumbnail),

                channelTitle: safeText(item.channelTitle),

                skill: safeText(item.skill),

                duration: safeText(item.duration),

                level: safeText(item.level)

            };

        })

        .filter(video => video.title);


    // ==================================================
    // RECOMMENDED PROJECTS
    // ==================================================

    const recommendedProjects = safeArray(data.recommendedProjects)

        .map(project => {

            const item = safeObject(project);

            return {

                title: safeText(item.title),

                description: safeText(item.description),

                skills: normalizeStringArray(item.skills),

                difficulty: safeText(item.difficulty),

                projectUrl: safeText(item.projectUrl)

            };

        })

        .filter(project => project.title);


    // ==================================================
    // FINAL NORMALIZED RESPONSE
    // ==================================================

    return {

        resumeOverview: {

            candidateName: safeText(overview.candidateName),

            currentProfile: safeText(overview.currentProfile),

            totalExperience: safeText(overview.totalExperience),

            targetRole: safeText(overview.targetRole),

            experienceLevel: safeText(overview.experienceLevel)

        },


        skillGapAnalysis: {

            overallMatch: safeScore(analysis.overallMatch),

            matchedSkillsCount: matchedSkills.length,

            missingSkillsCount: missingSkills.length,

            learningDuration: safeText(
                analysis.learningDuration
            ),

            strengths: normalizeStringArray(analysis.strengths),

            matchedSkills,

            missingSkills,

            skillsToImprove

        },


        skillAssessments,

        learningRoadmap: {

            progress: safeScore(roadmap.progress),

            phases

        },


        recommendedVideos,

        recommendedProjects,

        nextSteps: normalizeStringArray(data.nextSteps)

    };

}


// ======================================================
// SEARCH YOUTUBE VIDEOS FOR SKILLS
// ======================================================

async function getSkillLearningVideos(report) {

    try {

        const missingSkills =
            report.skillGapAnalysis.missingSkills || [];

        const skillsToImprove =
            report.skillGapAnalysis.skillsToImprove || [];


        // Combine missing skills and improvement skills

        const learningSkills = [

            ...new Set(

                [...missingSkills, ...skillsToImprove]

                    .map(skill => String(skill || '').trim())

                    .filter(Boolean)

            )

        ].slice(0, 3);


        if (!learningSkills.length) {

            console.log('No missing skills found for YouTube recommendations.');

            return [];

        }


        console.log(
            'Searching YouTube videos for:',
            learningSkills
        );


        // Search three skills in parallel

        const videoResults = await Promise.all(

            learningSkills.map(async (skill) => {

                try {

                    const videos = await searchYouTubeVideos(skill);

                    return Array.isArray(videos) ? videos : [];

                } catch (error) {

                    console.error(
                        `YouTube search failed for ${skill}:`,
                        error.response?.data || error.message
                    );

                    return [];

                }

            })

        );


        // Combine all videos

        const videos = videoResults.flat();


        // Remove duplicate YouTube video IDs

        const uniqueVideos = [

            ...new Map(

                videos

                    .filter(video => video && video.videoId)

                    .map(video => [
                        video.videoId,
                        video
                    ])

            ).values()

        ];


        console.log(
            `YouTube returned ${uniqueVideos.length} videos.`
        );


        return uniqueVideos;


    } catch (error) {

        console.error(
            'YouTube learning recommendation error:',
            error.message
        );

        return [];

    }

}


// ======================================================
// MAIN SKILL GAP ANALYSIS FUNCTION
// ======================================================

async function analyzeSkillGapText({

    resumeText,

    targetRole = '',

    experienceLevel = ''

}) {


    // ==================================================
    // STEP 1: VALIDATE RESUME
    // ==================================================

    if (

        !resumeText ||

        typeof resumeText !== 'string' ||

        resumeText.trim().length < 50

    ) {

        throw new Error(
            'Insufficient resume text for Skill Gap Analysis.'
        );

    }


    // ==================================================
    // STEP 2: BUILD PROMPT
    // ==================================================

    const prompt = buildSkillGapPrompt({

        resumeText,

        targetRole,

        experienceLevel

    });


    // ==================================================
    // STEP 3: PROVIDER PRIORITY
    // ==================================================

    const primaryProvider = (

        process.env.AI_PRIMARY_PROVIDER || 'gemini'

    ).toLowerCase();


    const providers = primaryProvider === 'openai'

        ? [

            {
                name: 'openai',
                analyze: analyzeWithOpenAI
            },

            {
                name: 'gemini',
                analyze: analyzeWithGemini
            }

        ]

        : [

            {
                name: 'gemini',
                analyze: analyzeWithGemini
            },

            {
                name: 'openai',
                analyze: analyzeWithOpenAI
            }

        ];


    let rawReport = null;

    let providerUsed = null;

    let lastError = null;


    // ==================================================
    // STEP 4: TRY AI PROVIDERS
    // ==================================================

    for (const provider of providers) {

        try {

            console.log(
                `Starting Skill Gap Analysis using ${provider.name}`
            );


            rawReport = await provider.analyze(prompt);


            if (

                !rawReport ||

                typeof rawReport !== 'object' ||

                Array.isArray(rawReport)

            ) {

                throw new Error(
                    `${provider.name} returned an invalid JSON object.`
                );

            }


            providerUsed = provider.name;


            console.log(
                `Skill Gap Analysis completed using ${provider.name}`
            );


            break;


        } catch (error) {

            lastError = error;


            console.error(

                `Skill Gap ${provider.name} Error:`,

                error.message

            );

        }

    }


    // ==================================================
    // STEP 5: CHECK AI RESPONSE
    // ==================================================

    if (!rawReport) {

        throw new Error(

            lastError?.message ||

            'Unable to generate Skill Gap Analysis.'

        );

    }


    // ==================================================
    // STEP 6: NORMALIZE AI RESPONSE
    // ==================================================

    const report = normalizeSkillGapReport(rawReport);


    // ==================================================
    // STEP 7: APPLY SUPPLIED TARGET ROLE
    // ==================================================

    if (targetRole) {

        report.resumeOverview.targetRole = targetRole;

    }


    if (experienceLevel) {

        report.resumeOverview.experienceLevel = experienceLevel;

    }


    // ==================================================
    // STEP 8: VALIDATE MINIMUM REPORT INFORMATION
    // ==================================================

    if (!report.resumeOverview.targetRole) {

        throw new Error(
            'AI could not identify a suitable target role.'
        );

    }


    if (

        !report.skillGapAnalysis.matchedSkills.length &&

        !report.skillGapAnalysis.missingSkills.length

    ) {

        throw new Error(
            'AI returned no skill gap analysis.'
        );

    }


    // ==================================================
    // STEP 9: FETCH YOUTUBE LEARNING VIDEOS
    // ==================================================

    // IMPORTANT:
    // This code is INSIDE the async function.
    // Therefore await works correctly.

    try {

        const youtubeVideos = await getSkillLearningVideos(report);


        if (youtubeVideos.length > 0) {

            report.recommendedVideos = youtubeVideos;

        } else {

            // Retain only AI recommendations with actual URLs.
            report.recommendedVideos =
                (report.recommendedVideos || [])
                    .filter(video => video.url);

        }


    } catch (error) {

        console.error(
            'YouTube integration error:',
            error.message
        );


        report.recommendedVideos =
            (report.recommendedVideos || [])
                .filter(video => video.url);

    }


    // ==================================================
    // STEP 10: RETURN RESULT
    // ==================================================

    return {

        provider: providerUsed,

        result: report

    };

}






/**
 * Upload Resume
 * POST /skillgap-upload-resume
 */

exports.uploadResume = async (req, res) => {
    let resumeId = null;
    let reportId = null;

    try {
        // 1. Validate file
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a PDF or DOCX resume.'
            });
        }

        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required.'
            });
        }

        // 2. Monthly upload limit
        const FREE_MONTHLY_LIMIT = 30;

        const [usageRows] = await DB.execute(
            `SELECT COUNT(*) AS used_count
             FROM skill_gap_resumes
             WHERE user_id = ?
               AND created_at >= DATE_FORMAT(CURDATE(), '%Y-%m-01')
               AND created_at < DATE_ADD(
                   DATE_FORMAT(CURDATE(), '%Y-%m-01'),
                   INTERVAL 1 MONTH
               )`,
            [userId]
        );

        const usedCount = Number(usageRows[0].used_count);

        if (usedCount >= FREE_MONTHLY_LIMIT) {
            return res.status(403).json({
                success: false,
                code: 'FREE_LIMIT_REACHED',
                message: 'You have used all 10 free resume uploads this month.',
                data: {
                    monthly_limit: FREE_MONTHLY_LIMIT,
                    used: usedCount,
                    remaining: 0,
                    requires_credits: true
                }
            });
        }

        // 3. Extract resume text
        const resumeText = await extractResumeText(req.file);

        if (!resumeText || resumeText.length < 50) {
            return res.status(422).json({
                success: false,
                message: 'Unable to extract sufficient text from resume.'
            });
        }

      

        // 5. Generate resume hash
        const resumeHash = crypto
            .createHash('sha256')
            .update(resumeText)
            .digest('hex');

        // 6. Get optional target role
        const targetRole = req.body?.targetRole || '';
        const experienceLevel = req.body?.experienceLevel || '';

        // 7. Save resume
        const [insertResult] = await DB.execute(
            `INSERT INTO skill_gap_resumes
        (user_id, file_name, file_type, resume_text, resume_hash)
        VALUES (?, ?, ?, ?, ?)`,
            [
                userId,
                req.file.originalname,
                path.extname(req.file.originalname).toLowerCase(),
                resumeText,
                resumeHash
            ]
        );

        resumeId = insertResult.insertId;

        if (!resumeId) {
            throw new Error('Failed to save resume.');
        }

        // 8. Create report record
        const [reportInsert] = await DB.execute(
            `INSERT INTO skill_gap_reports (
                resume_id,
                user_id,
                target_role,
                experience_level,
                analysis_status
            )
            VALUES (?, ?, ?, ?, 'processing')`,
            [
                resumeId,
                userId,
                targetRole || null,
                experienceLevel || null
            ]
        );

        reportId = reportInsert.insertId;

        // 9. Run AI Skill Gap Analysis
        const aiResponse = await analyzeSkillGapText({
            resumeText,
            targetRole,
            experienceLevel
        });

        const report = aiResponse.result;
        const analysis = report.skillGapAnalysis;
        const overview = report.resumeOverview;

        // 10. Save complete AI report
        await DB.execute(
            `UPDATE skill_gap_reports
             SET
                target_role = ?,
                experience_level = ?,
                ai_provider = ?,
                candidate_name = ?,
                current_profile = ?,
                total_experience = ?,
                overall_match = ?,
                matched_skills_count = ?,
                missing_skills_count = ?,
                learning_duration = ?,
                strengths = ?,
                matched_skills = ?,
                missing_skills = ?,
                skills_to_improve = ?,
                skill_assessments = ?,
                learning_roadmap = ?,
                recommended_videos = ?,
                recommended_projects = ?,
                next_steps = ?,
                report_json = ?,
                analysis_status = 'completed',
                error_message = NULL
             WHERE report_id = ?
               AND resume_id = ?
               AND user_id = ?`,
            [
                overview.targetRole || targetRole || null,
                overview.experienceLevel || experienceLevel || null,
                aiResponse.provider,
                overview.candidateName,
                overview.currentProfile,
                overview.totalExperience,
                analysis.overallMatch,
                analysis.matchedSkillsCount,
                analysis.missingSkillsCount,
                analysis.learningDuration,
                JSON.stringify(analysis.strengths),
                JSON.stringify(analysis.matchedSkills),
                JSON.stringify(analysis.missingSkills),
                JSON.stringify(analysis.skillsToImprove),
                JSON.stringify(report.skillAssessments),
                JSON.stringify(report.learningRoadmap),
                JSON.stringify(report.recommendedVideos),
                JSON.stringify(report.recommendedProjects),
                JSON.stringify(report.nextSteps),
                JSON.stringify(report),
                reportId,
                resumeId,
                userId
            ]
        );

        // 11. Return report
        return res.status(200).json({
            success: true,
            message: 'Resume uploaded and Skill Gap Analysis completed.',
            data: {
                resume_id: resumeId,
                report_id: reportId,
                file_name: req.file.originalname,
                status: 'completed',
                provider: aiResponse.provider,
                report,
                monthly_usage: {
                    limit: FREE_MONTHLY_LIMIT,
                    used: usedCount + 1,
                    remaining: Math.max(
                        0,
                        FREE_MONTHLY_LIMIT - (usedCount + 1)
                    ),
                    requires_credits: false
                }
            }
        });

    } catch (error) {
        console.error('Skill Gap Resume Upload Error:', error);

        // 12. Record analysis failure
        if (reportId) {
            try {
                await DB.execute(
                    `UPDATE skill_gap_reports
                     SET analysis_status = 'failed',
                         error_message = ?
                     WHERE report_id = ?
                       AND user_id = ?`,
                    [
                        String(error.message || 'Analysis failed').slice(0, 2000),
                        reportId,
                        req.user?.user_id
                    ]
                );
            } catch (dbError) {
                console.error(
                    'Failed to update Skill Gap report status:',
                    dbError
                );
            }
        }

        return res.status(500).json({
            success: false,
            message: resumeId
                ? 'Resume uploaded, but Skill Gap Analysis failed.'
                : 'Unable to process the uploaded resume.',
            data: {
                resume_id: resumeId,
                report_id: reportId,
                status: reportId ? 'failed' : 'upload_failed'
            }
        });
    }
};



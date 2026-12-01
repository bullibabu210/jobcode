
const { GoogleGenAI } = require("@google/genai");
const db = require("../../config/db");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const GEMINI_MODEL =
    process.env.GEMINI_MODEL || "gemini-2.5-flash";

// ==========================================
// HELPERS
// ==========================================

function getUserId(req) {
    return req.user?.user_id || req.user?.id || req.user?.userId;
}

function safeJson(value, fallback = []) {
    if (!value) return fallback;

    if (typeof value === "object") {
        return value;
    }

    try {
        return JSON.parse(value);
    } catch {
        return fallback;
    }
}

function normalizeUserSkills(rows = []) {
    const skillMap = new Map();

    for (const row of rows) {
        const name = String(row.soft_name || "").trim();

        if (!name) continue;

        const key = name.toLowerCase();

        if (!skillMap.has(key)) {
            skillMap.set(key, {
                skillName: name,
                versions: [],
                lastUsed: row.last_used || null,
                experienceYears: Number(row.exp_years || 0),
                experienceMonths: Number(row.exp_months || 0)
            });
        }

        const skill = skillMap.get(key);

        if (row.soft_ver && !skill.versions.includes(row.soft_ver)) {
            skill.versions.push(row.soft_ver);
        }

        // Keep the highest recorded experience for duplicate skill entries.
        const currentExperience =
            Number(row.exp_years || 0) * 12 +
            Number(row.exp_months || 0);

        const existingExperience =
            skill.experienceYears * 12 +
            skill.experienceMonths;

        if (currentExperience > existingExperience) {
            skill.experienceYears = Number(row.exp_years || 0);
            skill.experienceMonths = Number(row.exp_months || 0);
        }

        if (row.last_used) {
            skill.lastUsed = row.last_used;
        }
    }

    return Array.from(skillMap.values());
}

function formatProfileSkills(skills = []) {
    return skills.map(skill => {
        const versionText = skill.versions.length
            ? ` (${skill.versions.join(", ")})`
            : "";

        return `${skill.skillName}${versionText} - ${skill.experienceYears} years ${skill.experienceMonths} months`;
    }).join(", ");
}

function clamp(value, min = 0, max = 100) {
    const n = Number(value);
    return Math.max(min, Math.min(max, Number.isFinite(n) ? n : min));
}

function normalizeSkillLevel(value) {
    const allowed = [
        "beginner",
        "basic",
        "intermediate",
        "advanced",
        "expert",
        "unknown"
    ];

    return allowed.includes(value) ? value : "unknown";
}

function normalizeTargetLevel(value) {
    const allowed = [
        "beginner",
        "basic",
        "intermediate",
        "advanced",
        "expert"
    ];

    return allowed.includes(value) ? value : "intermediate";
}

function normalizePriority(value) {
    const allowed = ["low", "medium", "high"];
    return allowed.includes(value) ? value : "medium";
}



function normalizeTaskType(value) {
    const allowed = [
        "learning",
        "practice",
        "coding",
        "project",
        "assessment",
        "interview"
    ];

    return allowed.includes(value) ? value : "learning";
}

function normalizeDifficulty(value) {
    const allowed = ["easy", "medium", "hard"];
    return allowed.includes(value) ? value : "medium";
}

function normalizeTaskStatus(value) {
    const allowed = ["not_started", "in_progress", "completed"];
    return allowed.includes(value) ? value : "not_started";
}

function normalizeSkillStatus(value) {
    const allowed = ["not_started", "in_progress", "completed"];
    return allowed.includes(value) ? value : "not_started";
}

function normalizeMilestoneStatus(value) {
    const allowed = ["not_started", "in_progress", "completed"];
    return allowed.includes(value) ? value : "not_started";
}

function parseJsonResponse(text) {
    if (!text) {
        throw new Error("Gemini returned an empty response");
    }

    try {
        return JSON.parse(text);
    } catch {
        const cleaned = text
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        return JSON.parse(cleaned);
    }
}

// ==========================================
// GEMINI ROADMAP GENERATOR
// ==========================================

async function generateCareerRoadmapAI(data) {
    const isTransition = data.roadmapType === "career_transition";

    const careerObjective = isTransition
        ? `
CAREER TRANSITION:
The candidate wants to move from "${data.currentRole}" to "${data.targetRole}".

Your responsibilities:
1. Compare the candidate's current skills with the target role requirements.
2. Identify missing skills and skills that need improvement.
3. Do not treat existing skills as missing.
4. Recommend the most important skills required for the target role.
5. Include practical projects relevant to the target role.
6. Include portfolio development.
7. Include interview preparation for the target role.
8. Explain how the candidate can use existing experience in the new role.
9. Build a realistic transition plan.
`
        : `
CAREER GROWTH:
The candidate wants to grow in their existing role: "${data.currentRole}".

Do not change the candidate's career direction.

Your responsibilities:
1. Analyze the candidate's current skills.
2. Identify advanced skills needed to grow in the current role.
3. Recommend improvements to existing skills.
4. Include advanced practical projects.
5. Include relevant certifications where useful.
6. Include leadership, mentoring and communication improvements where relevant.
7. Help the candidate become a senior-level or expert professional in the same career path.
8. Do not create an unnecessary career transition.
`;

    const prompt = `
You are an expert career coach, technical mentor and skills analyst.

Create a personalized career roadmap using the candidate's actual profile.

CANDIDATE PROFILE:

Current Role: ${data.currentRole}
Experience: ${data.experience || "Not specified"}
Current Skills: ${data.currentSkills || "Not specified"}

ROADMAP OBJECTIVE:
${careerObjective}

Duration: ${data.duration} months
Weekly Learning Hours: ${data.weeklyHours}
Career Goal Description: ${data.description || "Not specified"}

RULES:

1. Analyze the candidate's actual current role and skills.
2. Do not invent current skills.
3. Do not treat an experienced candidate as a beginner.
4. Create exactly ${data.duration} milestones.
5. Each milestone represents one month.
6. Each milestone must contain 4 to 6 actionable tasks.
7. Make the workload realistic for ${data.weeklyHours} hours per week.
8. Include learning, practice, coding, assessment and project tasks.
9. Avoid repetitive tasks.
10. Include practical projects and portfolio work where relevant.
11. The final milestone must include career readiness and interview preparation.
12. Return a readiness score from 0 to 100.
13. Readiness is a learning readiness estimate, not a hiring probability.
14. Skill gap score is 0 to 100. Higher means a larger skill gap.
15. Provide a recommendation for every identified skill gap.
16. Estimated task hours must be numeric.
17. For Career Growth, focus on advanced skills and improvements in the current role.
18. For Career Transition, focus on the target role's missing skills and requirements.
19. Do not include skills unrelated to the selected career objective.
20. Keep the roadmap practical and specific.

VALID ENUMS:

Skill levels:
beginner, basic, intermediate, advanced, expert, unknown

Target levels:
beginner, basic, intermediate, advanced, expert

Priority:
low, medium, high

Task type:
learning, practice, coding, project, assessment, interview

Difficulty:
easy, medium, hard

RETURN JSON ONLY:

{
  "roadmapTitle": "string",
  "summary": "string",
  "readinessScore": 0,
  "skillGaps": [
    {
      "skillName": "string",
      "currentLevel": "unknown",
      "targetLevel": "intermediate",
      "priority": "medium",
      "gapScore": 50,
      "recommendation": "string"
    }
  ],
  "milestones": [
    {
      "month": 1,
      "title": "string",
      "description": "string",
      "objectives": ["string"],
      "skills": ["string"],
      "tasks": [
        {
          "title": "string",
          "description": "string",
          "type": "learning",
          "difficulty": "medium",
          "priority": "medium",
          "estimatedHours": 2,
          "skills": ["string"]
        }
      ]
    }
  ]
}
`;

    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            temperature: 0.4
        }
    });

    const roadmap = parseJsonResponse(response.text);

    if (!roadmap || !Array.isArray(roadmap.milestones)) {
        throw new Error("Invalid roadmap generated by Gemini");
    }

    if (roadmap.milestones.length !== Number(data.duration)) {
        throw new Error(
            `Expected ${data.duration} milestones, received ${roadmap.milestones.length}`
        );
    }

    roadmap.skillGaps = Array.isArray(roadmap.skillGaps)
        ? roadmap.skillGaps
        : [];

    roadmap.milestones = roadmap.milestones.map((milestone, index) => ({
        month: index + 1,
        title: milestone.title || `Month ${index + 1}`,
        description: milestone.description || "",
        objectives: Array.isArray(milestone.objectives)
            ? milestone.objectives
            : [],
        skills: Array.isArray(milestone.skills)
            ? milestone.skills
            : [],
        tasks: Array.isArray(milestone.tasks)
            ? milestone.tasks
            : []
    }));

    roadmap.readinessScore = clamp(roadmap.readinessScore);

    return roadmap;
}

// ==========================================
// CALCULATE ROADMAP COUNTS
// ==========================================

async function recalculateRoadmap(connection, roadmapId, userId) {

    const [[taskStats]] = await connection.execute(
        `SELECT
            COUNT(*) AS total_tasks,
            SUM(task_status = 'completed') AS completed_tasks
         FROM career_roadmap_tasks
         WHERE roadmap_id = ? AND user_id = ?`,
        [roadmapId, userId]
    );

    const [[milestoneStats]] = await connection.execute(
        `SELECT
            COUNT(*) AS total_milestones,
            SUM(milestone_status = 'completed') AS completed_milestones
         FROM career_roadmap_milestones
         WHERE roadmap_id = ? AND user_id = ?`,
        [roadmapId, userId]
    );

    const totalTasks = Number(taskStats.total_tasks || 0);
    const completedTasks = Number(taskStats.completed_tasks || 0);

    const totalMilestones = Number(milestoneStats.total_milestones || 0);
    const completedMilestones = Number(milestoneStats.completed_milestones || 0);

    await connection.execute(
        `UPDATE career_roadmaps
         SET total_tasks = ?,
             completed_tasks = ?,
             total_milestones = ?,
             completed_milestones = ?,
             roadmap_status = CASE
                WHEN ? > 0 AND ? = ? THEN 'completed'
                WHEN ? > 0 THEN 'in_progress'
                ELSE 'generated'
             END
         WHERE id = ? AND user_id = ?`,
        [
            totalTasks,
            completedTasks,
            totalMilestones,
            completedMilestones,
            totalTasks,
            completedTasks,
            totalTasks,
            totalTasks,
            roadmapId,
            userId
        ]
    );

    // Update milestone task progress
    await connection.execute(
        `UPDATE career_roadmap_milestones m
         LEFT JOIN (
            SELECT
                milestone_id,
                COUNT(*) AS total,
                SUM(task_status = 'completed') AS completed
            FROM career_roadmap_tasks
            WHERE roadmap_id = ? AND user_id = ?
            GROUP BY milestone_id
         ) t ON t.milestone_id = m.id
         SET
            m.progress_percentage = CASE
                WHEN COALESCE(t.total, 0) = 0 THEN 0
                ELSE ROUND(COALESCE(t.completed, 0) / t.total * 100, 2)
            END,
            m.milestone_status = CASE
                WHEN COALESCE(t.total, 0) > 0
                     AND COALESCE(t.completed, 0) = t.total
                    THEN 'completed'
                WHEN COALESCE(t.completed, 0) > 0
                    THEN 'in_progress'
                ELSE 'not_started'
            END,
            m.completed_at = CASE
                WHEN COALESCE(t.total, 0) > 0
                     AND COALESCE(t.completed, 0) = t.total
                    THEN COALESCE(m.completed_at, NOW())
                ELSE NULL
            END
         WHERE m.roadmap_id = ? AND m.user_id = ?`,
        [roadmapId, userId, roadmapId, userId]
    );

    return {
        totalTasks,
        completedTasks,
        totalMilestones,
        completedMilestones
    };
}

// ==========================================
// CONTROLLER
// ==========================================

module.exports = {

    // ======================================
    // GENERATE CAREER ROADMAP
    // POST /api/career-roadmap/generate
    // ======================================

// ======================================
// GENERATE CAREER ROADMAP
// POST /api/career-roadmap/generate
// ======================================

generateCareerRoadmap: async (req, res) => {
    let connection = null;

    try {
        const userId = getUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const body = req.body || {};

        const {
            roadmapType = "career_growth",
            targetRole,
            duration = 6,
            weeklyHours = 8,
            description
        } = body;

        // Validate roadmap type.
        if (!["career_growth", "career_transition"].includes(roadmapType)) {
            return res.status(400).json({
                success: false,
                message: "Invalid roadmap type"
            });
        }

        // Validate target role for career transition.
        if (
            roadmapType === "career_transition" &&
            (!targetRole || !String(targetRole).trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Target role is required for career transition"
            });
        }

        const roadmapDuration = Number(duration);
        const learningHours = Number(weeklyHours);

        if (![3, 6, 9, 12].includes(roadmapDuration)) {
            return res.status(400).json({
                success: false,
                message: "Duration must be 3, 6, 9 or 12 months"
            });
        }

        if (
            !Number.isFinite(learningHours) ||
            learningHours < 1 ||
            learningHours > 40
        ) {
            return res.status(400).json({
                success: false,
                message: "Weekly hours must be between 1 and 40"
            });
        }

        // ======================================
        // 1. FETCH CURRENT USER PROFILE
        // ======================================

        const [profileRows] = await db.execute(
            `SELECT
                user_position,
                jobExpyears,
                jobExpMonths
             FROM basic_details
             WHERE users_id = ?
             LIMIT 1`,
            [userId]
        );

        if (!profileRows.length) {
            return res.status(404).json({
                success: false,
                message: "Career profile not found. Please complete your profile."
            });
        }

        const profile = profileRows[0];

        const currentRole = String(profile.user_position || "").trim();

        if (!currentRole) {
            return res.status(400).json({
                success: false,
                message: "Please update your current job role in your profile"
            });
        }

        const experienceYears = Number(profile.jobExpyears || 0);
        const experienceMonths = Number(profile.jobExpMonths || 0);

        const experience =
            `${experienceYears} years ${experienceMonths} months`;

        // ======================================
        // 2. FETCH CURRENT USER SKILLS
        // ======================================

        const [skillRows] = await db.execute(
            `SELECT
                soft_name,
                soft_ver,
                last_used,
                exp_years,
                exp_months
             FROM skill_details
             WHERE users_id = ?
             ORDER BY soft_name ASC`,
            [userId]
        );

        const currentSkillDetails = normalizeUserSkills(skillRows);

        if (!currentSkillDetails.length) {
            return res.status(400).json({
                success: false,
                message: "No skills found. Please add your skills to your profile before generating a roadmap."
            });
        }

        const currentSkills = formatProfileSkills(currentSkillDetails);

        // ======================================
        // 3. DETERMINE FINAL TARGET ROLE
        // ======================================

        const finalTargetRole =
            roadmapType === "career_transition"
                ? String(targetRole).trim()
                : currentRole;

        // Target role is not supplied by the frontend in growth mode.
        // For growth, the roadmap stays within the current role.

        console.log("Career Roadmap Profile:", {
            userId,
            roadmapType,
            currentRole,
            targetRole: finalTargetRole,
            experience,
            totalSkills: currentSkillDetails.length
        });

        // ======================================
        // 4. GENERATE AI ROADMAP
        // ======================================

        const roadmap = await generateCareerRoadmapAI({
            roadmapType,
            currentRole,
            targetRole: finalTargetRole,
            experience,
            duration: roadmapDuration,
            currentSkills,
            weeklyHours: learningHours,
            description: description || ""
        });

        // ======================================
        // 5. SAVE ROADMAP IN DATABASE
        // ======================================

        connection = await db.getConnection();

        await connection.beginTransaction();

        // Save career goal.
        const [goalResult] = await connection.execute(
            `INSERT INTO career_goals
            (
                user_id,
                target_role,
                current_role,
                experience,
                duration_months,
                current_skills,
                target_skills,
                weekly_learning_hours,
                goal_description,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')`,
            [
                userId,
                finalTargetRole,
                currentRole,
                experience,
                roadmapDuration,
                currentSkills,
                null,
                learningHours,
                description || null
            ]
        );

        const careerGoalId = goalResult.insertId;

        // Calculate total tasks.
        const totalTasks = roadmap.milestones.reduce(
            (total, milestone) =>
                total + milestone.tasks.length,
            0
        );

        // Save roadmap.
        const [roadmapResult] = await connection.execute(
            `INSERT INTO career_roadmaps
            (
                user_id,
                career_goal_id,
                roadmap_title,
                roadmap_summary,
                readiness_score,
                total_milestones,
                completed_milestones,
                total_tasks,
                completed_tasks,
                roadmap_duration_months,
                roadmap_status,
                ai_model,
                generation_version,
                started_at
            )
            VALUES (?, ?, ?, ?, ?, ?, 0, ?, 0, ?, 'generated', ?, 'v1', CURDATE())`,
            [
                userId,
                careerGoalId,
                roadmap.roadmapTitle,
                roadmap.summary,
                roadmap.readinessScore,
                roadmap.milestones.length,
                totalTasks,
                roadmapDuration,
                GEMINI_MODEL
            ]
        );

        const roadmapId = roadmapResult.insertId;

        // ======================================
        // 6. SAVE SKILL GAPS
        // ======================================

        for (const skill of roadmap.skillGaps) {
            if (!skill.skillName) continue;

            await connection.execute(
                `INSERT INTO career_roadmap_skill_gaps
                (
                    roadmap_id,
                    user_id,
                    skill_name,
                    current_level,
                    target_level,
                    priority,
                    gap_score,
                    learning_status,
                    learning_recommendation
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, 'not_started', ?)`,
                [
                    roadmapId,
                    userId,
                    skill.skillName,
                    normalizeSkillLevel(skill.currentLevel),
                    normalizeTargetLevel(skill.targetLevel),
                    normalizePriority(skill.priority),
                    clamp(skill.gapScore),
                    skill.recommendation || null
                ]
            );
        }

        // ======================================
        // 7. SAVE MILESTONES AND TASKS
        // ======================================

        let taskOrder = 0;

        for (let i = 0; i < roadmap.milestones.length; i++) {
            const milestone = roadmap.milestones[i];

            const [milestoneResult] = await connection.execute(
                `INSERT INTO career_roadmap_milestones
                (
                    roadmap_id,
                    user_id,
                    milestone_order,
                    milestone_title,
                    milestone_description,
                    start_month,
                    end_month,
                    learning_objectives,
                    skills_covered,
                    milestone_status,
                    progress_percentage
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'not_started', 0)`,
                [
                    roadmapId,
                    userId,
                    i + 1,
                    milestone.title,
                    milestone.description,
                    milestone.month,
                    milestone.month,
                    JSON.stringify(milestone.objectives),
                    JSON.stringify(milestone.skills)
                ]
            );

            const milestoneId = milestoneResult.insertId;

            for (const task of milestone.tasks) {
                if (!task.title) continue;

                taskOrder++;

                await connection.execute(
                    `INSERT INTO career_roadmap_tasks
                    (
                        roadmap_id,
                        milestone_id,
                        user_id,
                        task_title,
                        task_description,
                        task_type,
                        difficulty,
                        priority,
                        estimated_hours,
                        task_order,
                        skills_covered,
                        task_status,
                        progress_percentage
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'not_started', 0)`,
                    [
                        roadmapId,
                        milestoneId,
                        userId,
                        task.title,
                        task.description || null,
                        normalizeTaskType(task.type),
                        normalizeDifficulty(task.difficulty),
                        normalizePriority(task.priority),
                        Math.max(0, Number(task.estimatedHours) || 1),
                        taskOrder,
                        JSON.stringify(
                            Array.isArray(task.skills) ? task.skills : []
                        )
                    ]
                );
            }
        }

        await connection.commit();

        return res.status(201).json({
            success: true,
            message: "Career roadmap generated successfully",
            data: {
                careerGoalId,
                roadmapId,
                roadmapType,
                currentRole,
                targetRole: finalTargetRole,
                experience,
                totalSkills: currentSkillDetails.length,
                roadmapTitle: roadmap.roadmapTitle,
                summary: roadmap.summary,
                readinessScore: roadmap.readinessScore,
                totalMilestones: roadmap.milestones.length,
                totalTasks,
                duration: roadmapDuration
            }
        });

    } catch (error) {
        if (connection) {
            try {
                await connection.rollback();
            } catch (rollbackError) {
                console.error("Rollback error:", rollbackError);
            }
        }

        console.error("Generate Career Roadmap Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate career roadmap",
            error: process.env.NODE_ENV === "development"
                ? error.message
                : undefined
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
},


getCareerProfile: async (req, res) => {
    try {
        const userId = getUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        // Fetch current role and experience.
        const [profileRows] = await db.execute(
            `SELECT
                user_position,
                jobExpyears,
                jobExpMonths
             FROM basic_details
             WHERE users_id = ?
             LIMIT 1`,
            [userId]
        );

        if (!profileRows.length) {
            return res.status(404).json({
                success: false,
                message: "Career profile not found. Please complete your profile."
            });
        }

        const profile = profileRows[0];

        // Fetch skills from the user's skill profile.
        const [skillRows] = await db.execute(
            `SELECT
                soft_name,
                soft_ver,
                last_used,
                exp_years,
                exp_months
             FROM skill_details
             WHERE users_id = ?
             ORDER BY soft_name ASC`,
            [userId]
        );

        const skills = normalizeUserSkills(skillRows);

        return res.status(200).json({
            success: true,
            data: {
                currentRole: profile.user_position || "",
                experience: {
                    years: Number(profile.jobExpyears || 0),
                    months: Number(profile.jobExpMonths || 0)
                },
                skills,
                totalSkills: skills.length
            }
        });

    } catch (error) {
        console.error("Get Career Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch career profile"
        });
    }
},

    // ======================================
    // GET ROADMAP BY ID
    // GET /api/career-roadmap/:roadmapId
    // ======================================

    getCareerRoadmapById: async (req, res) => {
        

        try {

            const userId = getUserId(req);

            const roadmapId = Number(req.params.roadmapId);

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized"
                });
            }

            if (!Number.isInteger(roadmapId) || roadmapId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid roadmap ID"
                });
            }

            const [roadmaps] = await db.execute(
                `SELECT r.*, 
                        g.target_role,
                        g.current_role,
                        g.experience,
                        g.current_skills,
                        g.target_skills,
                        g.weekly_learning_hours,
                        g.goal_description
                 FROM career_roadmaps r
                 INNER JOIN career_goals g ON g.id = r.career_goal_id
                 WHERE r.id = ? AND r.user_id = ?
                 LIMIT 1`,
                [roadmapId, userId]
            );

            if (!roadmaps.length) {
                return res.status(404).json({
                    success: false,
                    message: "Roadmap not found"
                });
            }

            const roadmap = roadmaps[0];

            const [skillGaps] = await db.execute(
                `SELECT *
                 FROM career_roadmap_skill_gaps
                 WHERE roadmap_id = ? AND user_id = ?
                 ORDER BY gap_score DESC`,
                [roadmapId, userId]
            );

            const [milestones] = await db.execute(
                `SELECT *
                 FROM career_roadmap_milestones
                 WHERE roadmap_id = ? AND user_id = ?
                 ORDER BY milestone_order ASC`,
                [roadmapId, userId]
            );

            const [tasks] = await db.execute(
                `SELECT *
                 FROM career_roadmap_tasks
                 WHERE roadmap_id = ? AND user_id = ?
                 ORDER BY task_order ASC`,
                [roadmapId, userId]
            );

            const formattedMilestones = milestones.map(milestone => ({
                ...milestone,
                learning_objectives: safeJson(milestone.learning_objectives),
                skills_covered: safeJson(milestone.skills_covered),
                tasks: tasks.filter(
                    task => Number(task.milestone_id) === Number(milestone.id)
                )
            }));

            
// Calculate roadmap progress
const completedTasks = tasks.filter(
    task => task.task_status === 'completed'
).length;

const completedMilestones = milestones.filter(
    milestone => milestone.milestone_status === 'completed'
).length;

const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

// Return all roadmap data
return res.status(200).json({
    success: true,
    message: "Career roadmap fetched successfully",

    data: {
        roadmap,

        overview: {
            readinessScore: Number(roadmap.readiness_score || 0),
            totalMilestones: milestones.length,
            totalTasks: tasks.length,
            totalSkills: skillGaps.length,
            completedMilestones,
            completedTasks,
            progress
        },

        skillGaps,

        milestones: formattedMilestones,

        // Return tasks separately for the Tasks tab
        tasks,

        // These will be populated after implementing
        // project and resource generation/storage
        projects: [],
        resources: []
    }
});


        } catch (error) {

            console.error("Get Career Roadmap Error:", error);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch career roadmap"
            });
        }
    },

    // ======================================
    // GET LATEST ROADMAP
    // GET /api/career-roadmap/latest
    // ======================================

   getLatestCareerRoadmap: async (req, res) => {
    try {
        const userId = getUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const [rows] = await db.execute(
            `SELECT id
             FROM career_roadmaps
             WHERE user_id = ?
               AND roadmap_status != 'archived'
             ORDER BY created_at DESC
             LIMIT 1`,
            [userId]
        );

        if (!rows.length) {
            return res.status(404).json({
                success: false,
                message: "No career roadmap found"
            });
        }

        // Use the same parameter name as getCareerRoadmapById.
        req.params.roadmapId = rows[0].id;

        return module.exports.getCareerRoadmapById(req, res);

    } catch (error) {
        console.error("Get Latest Roadmap Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch latest roadmap"
        });
    }
},

    // ======================================
    // LIST USER ROADMAPS
    // GET /api/career-roadmap
    // ======================================

    
getCareerRoadmaps: async (req, res) => {

    try {

        const userId = getUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const [rows] = await db.execute(
            `SELECT
                r.*,
                g.target_role,
                g.current_role,
                g.experience
             FROM career_roadmaps r
             INNER JOIN career_goals g
                ON g.id = r.career_goal_id
             WHERE r.user_id = ?
               AND r.roadmap_status != 'archived'
             ORDER BY r.created_at DESC
             LIMIT 2`,
            [userId]
        );

        return res.status(200).json({
            success: true,
            message: "Latest career roadmaps fetched successfully",
            data: rows
        });

    } catch (error) {

        console.error("List Career Roadmaps Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch career roadmaps"
        });
    }
},


    // ======================================
    // UPDATE TASK PROGRESS
    // PUT /api/career-roadmap/task/:taskId
    // ======================================

    updateTaskProgress: async (req, res) => {

        let connection;

        try {

            const userId = getUserId(req);
            const taskId = Number(req.params.taskId);

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized"
                });
            }

            const { taskStatus, progressPercentage, userNotes } = req.body;

            const status = normalizeTaskStatus(taskStatus);
            const progress = clamp(progressPercentage);

            connection = await db.getConnection();
            await connection.beginTransaction();

            const [tasks] = await connection.execute(
                `SELECT id, roadmap_id, milestone_id
                 FROM career_roadmap_tasks
                 WHERE id = ? AND user_id = ?
                 LIMIT 1`,
                [taskId, userId]
            );

            if (!tasks.length) {
                await connection.rollback();

                return res.status(404).json({
                    success: false,
                    message: "Task not found"
                });
            }

            const task = tasks[0];

            const finalProgress = status === "completed" ? 100 : progress;
            const finalStatus = finalProgress === 100 ? "completed" : status;

            await connection.execute(
                `UPDATE career_roadmap_tasks
                 SET task_status = ?,
                     progress_percentage = ?,
                     user_notes = ?,
                     started_at = CASE
                        WHEN ? != 'not_started'
                            THEN COALESCE(started_at, NOW())
                        ELSE started_at
                     END,
                     completed_at = CASE
                        WHEN ? = 'completed'
                            THEN COALESCE(completed_at, NOW())
                        ELSE NULL
                     END
                 WHERE id = ? AND user_id = ?`,
                [
                    finalStatus,
                    finalProgress,
                    userNotes || null,
                    finalStatus,
                    finalStatus,
                    taskId,
                    userId
                ]
            );

            await recalculateRoadmap(connection, task.roadmap_id, userId);

            await connection.commit();

            return res.status(200).json({
                success: true,
                message: "Task progress updated successfully"
            });

        } catch (error) {

            if (connection) {
                await connection.rollback();
            }

            console.error("Update Task Progress Error:", error);

            return res.status(500).json({
                success: false,
                message: "Failed to update task progress"
            });

        } finally {

            if (connection) {
                connection.release();
            }
        }
    },

    // ======================================
    // UPDATE SKILL GAP PROGRESS
    // PUT /api/career-roadmap/skill/:skillId
    // ======================================

    updateSkillProgress: async (req, res) => {

        try {

            const userId = getUserId(req);
            const skillId = Number(req.params.skillId);

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized"
                });
            }

            const { learningStatus } = req.body;

            const status = normalizeSkillStatus(learningStatus);

            const [result] = await db.execute(
                `UPDATE career_roadmap_skill_gaps
                 SET learning_status = ?
                 WHERE id = ? AND user_id = ?`,
                [status, skillId, userId]
            );

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Skill not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Skill progress updated successfully"
            });

        } catch (error) {

            console.error("Update Skill Progress Error:", error);

            return res.status(500).json({
                success: false,
                message: "Failed to update skill progress"
            });
        }
    },

    // ======================================
    // ARCHIVE ROADMAP
    // DELETE /api/career-roadmap/:roadmapId
    // ======================================

    archiveCareerRoadmap: async (req, res) => {

        try {

            const userId = getUserId(req);
            const roadmapId = Number(req.params.roadmapId);

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized"
                });
            }

            const [result] = await db.execute(
                `UPDATE career_roadmaps
                 SET roadmap_status = 'archived'
                 WHERE id = ? AND user_id = ?`,
                [roadmapId, userId]
            );

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Roadmap not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Roadmap archived successfully"
            });

        } catch (error) {

            console.error("Archive Career Roadmap Error:", error);

            return res.status(500).json({
                success: false,
                message: "Failed to archive career roadmap"
            });
        }
    },

    // ======================================
// GET USER CAREER PROFILE
// GET /api/career-roadmap/profile
// ======================================


};

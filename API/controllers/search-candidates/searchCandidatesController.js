const DB = require("../../config/db");
const axios = require("axios");
const crypto = require("crypto");
const { generateEmbedding } = require("../../services/embeddingService");
const { generateCandidateIntelligence} = require("../../services/candidateIntelligenceService");



/* =========================================================
AI EVIDENCE CACHE
Prevents repeated Gemini calls for same JD + candidate
========================================================= */

const aiEvidenceCache = new Map();

function getAIEvidenceCacheKey(jdRole = "", user = {}) {
  return [
    (jdRole || "").toLowerCase().trim(),
    user.user_id || "",
    (user.user_position || "").toLowerCase().trim()
  ].join("_");
}

function cleanupAIEvidenceCache() {
  const MAX_CACHE_SIZE = 1000;

  if (aiEvidenceCache.size > MAX_CACHE_SIZE) {
    aiEvidenceCache.clear();
    console.log("AI evidence cache cleared");
  }
}

/* =========================================================
UTILITIES
========================================================= */

function safeLower(v) {
  return typeof v === "string" ? v.toLowerCase() : "";
}

const stopWords = [
  "with",
  "years",
  "experience",
  "and",
  "for",
  "the",
  "in",
  "want",
  "need",
  "looking",
  "require",
  "required",
  "project",
  "projects",
  "knowledge",
  "understanding",
  "good",
  "strong",
  "basic",
  "hands",
  "on",
  "desired",
  "skills",
  "skill",
  "expertise",
  "programmer",
  "programming",
  "candidate",
  "profile",
  "skill",
  "skills",
   "senior",
  "junior",
  "lead",
  "principal",
  "create",
  "creating",
  "intuitive",
  "visually",
  "engaging",
  "experience",
  "experiences",
  "team",
  "responsibilities",
  "collaborate",
  "build",
  "develop",
  "maintain",
  "full",
  "time"
];

function extractKnownSkills(text = "") {
const knownSkills = [
  "angular",
  "react",
  "vue",
  "node",
  "express",
  "typescript",
  "javascript",
  "rxjs",
  "html",
  "css",
  "bootstrap",
  "sass",
  "scss",
  "mysql",
  "mongodb",
  "postgresql",
  "redis",
  "graphql",
  "rest",
  "rest api",
  "restful",
  "api",
  "api integration",
  "microservices",
  "java",
  "spring",
  "python",
  "django",
  "aws",
  "azure",
  "docker",
  "kubernetes",
  "jenkins",
  "git",
  "agile",
  "scrum",
  "nextjs",
  "figma",
  "adobe xd",
  "wireframing",
  "prototyping"
];

  const lower = text.toLowerCase();

  return knownSkills.filter(skill =>
    lower.includes(skill)
  );
}

function extractWords(text = "") {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.includes(w));
}

function getSalaryFit(finalSalary, expectedSalary) {
  if (!finalSalary || !expectedSalary) {
    return "Unknown";
  }

  const expected =
    Number(
      String(expectedSalary).replace(/[^\d]/g, "")
    );

  const offered =
    Number(
      String(finalSalary).replace(/[^\d]/g, "")
    );

  if (expected <= offered) {
    return "Good";
  }

  if (expected <= offered * 1.2) {
    return "Negotiable";
  }

  return "Over Budget";
}

/* =========================================================
SKILL ALIASES
========================================================= */

const skillAliases = {
  rest: "rest api",
  restful: "rest api",
  "rest api": "rest api",
  "restful api": "rest api",
  "restful apis": "rest api",
  "web service": "rest api",
  "web services": "rest api",

  api: "api integration",
  apis: "api integration",
  "api integration": "api integration",
  "third party api": "api integration",
  "third-party api": "api integration",
  "third party apis": "api integration",
  "third-party apis": "api integration",
  microservices: "microservices",
  mysql: "mysql",
  angularjs: "angular",
  nodejs: "node",
  uxui: "uiux",

  "typed scripting environments": "typescript",
  "reactive state-management patterns": "rxjs",
  "spa ecosystems": "angular",
  "component-driven spa ecosystems": "angular",
  "api-first service platforms": "rest api",
  "distributed version-control workflows": "git",
  "cloud-native infrastructure platforms": "aws",
  "containerized deployment environments": "docker",
  "event-streaming architectures": "kafka",
  "graph-oriented api ecosystems": "graphql",
  "ci/cd automation tooling": "jenkins",
  "edge-rendering": "nextjs",
  "ssr ecosystems": "nextjs",
  "observability": "monitoring",
  "monitoring systems": "monitoring",
  "rest apis": "rest api",
  "node js": "node",
  "node.js": "node",
  "js": "javascript",
  "ts": "typescript",
  "type script": "typescript",
  "bootstrap css": "bootstrap",
    reactjs: "react",
  "react js": "react",

  angularjs: "angular",
  "angular 2": "angular",
  "angular 4": "angular",
  "angular 5": "angular",
  "angular 6": "angular",
  "angular 7": "angular",
  "angular 8": "angular",
  "angular 9": "angular",
  "angular 10": "angular",
  "angular 11": "angular",
  "angular 12": "angular",
  "angular 13": "angular",
  "angular 14": "angular",
  "angular 15": "angular",
  "angular 16": "angular",
  "angular 17": "angular",
  "reactive forms": "rxjs",
  observables: "rxjs",
  "typescript/javascript": "typescript",
  "responsive web design": "responsive",
  "cross-browser": "cross browser",
  "api development": "rest api"
};

/* =========================================================
NORMALIZE SKILL ALIAS
========================================================= */

function normalizeSkillAlias(skill = "") {
  const cleaned = skill
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return skillAliases[cleaned] || cleaned;
}

/* =========================================================
NORMALIZE
========================================================= */

function normalizeWords(words) {
  const map = {
    develoer: "developer",
    developr: "developer",
    devloper: "developer",
    develper: "developer",
  };
  return words.map((w) => map[w] || w);
}

/* =========================================================
LOCATION ALIASES
========================================================= */

const locationAliases = {
  bangalore: "bengaluru",
  bengaluru: "bengaluru",
  bombay: "mumbai",
  mumbai: "mumbai",
  madras: "chennai",
  chennai: "chennai",
  calcutta: "kolkata",
  kolkata: "kolkata",
  vizag: "visakhapatnam",
  hyderabad: "hyderabad",
};

/* =========================================================
NORMALIZE LOCATION
========================================================= */

function normalizeLocation(location = "") {

  // ✅ HANDLE ARRAY
  if (Array.isArray(location)) {
    location = location.join(", ");
  }

  // ✅ HANDLE OBJECT
  if (
    typeof location === "object" &&
    location !== null
  ) {
    location = JSON.stringify(location);
  }

  // ✅ FORCE STRING
  location = String(location);

  const cleaned =
    location.toLowerCase().trim();

  return (
    locationAliases[cleaned] ||
    cleaned
  );
}
// Not currently used but can be integrated for better keyword parsing and skill extraction

const roleOntology = {

  /* =========================================================
  FRONTEND ENGINEERING
  ========================================================= */
htmlcss: {
  roles: [
    "html developer",
    "html engineer",
    "html css developer",
    "css developer",
    "markup developer",
    "responsive web developer",
    "landing page developer",
    "web template developer",
    "static web developer",
    "website developer"
  ],

  mandatorySkills: [
    "html",
    "css"
  ],

  optionalSkills: [
    "html5",
    "css3",
    "bootstrap",
    "scss",
    "sass",
    "less",
    "flexbox",
    "grid",
    "responsive design",
    "media queries",
    "cross browser compatibility",
    "javascript",
    "jquery",
    "seo",
    "accessibility",
    "figma to html",
    "xd to html"
  ]
},

  frontend: {

    roles: [

      "frontend",
      "frontend developer",
      "front end developer",
      "frontend engineer",
      "web developer",
      "react developer",
      "angular developer",
      "vue developer",
      "javascript developer",
      "typescript developer",
      "css developer",
      "spa developer",
      "ui developer",
      "frontend architect",
      "client-side engineer",
      "presentation layer engineer"

    ],

    skills: [

      "angular",
      "react",
      "vue",
      "javascript",
      "typescript",
      "html",
      "css",
      "rxjs",
      "nextjs",
      "spa",
      "ssr"

    ],

  },


  /* =========================================================
  BACKEND ENGINEERING
  ========================================================= */

  backend: {

    roles: [

      "backend",
      "backend developer",
      "backend engineer",
      "api developer",
      "server side developer",
      "java developer",
      "python developer",
      "node developer",
      "software engineer",
      "platform engineer",
      "microservices engineer"

    ],

    skills: [

      "node",
      "nodejs",
      "express",
      "java",
      "spring",
      "python",
      "django",
      "rest api",
      "graphql",
      "microservices"

    ],

  },


  /* =========================================================
  FULL STACK ENGINEERING
  ========================================================= */

  fullstack: {

    roles: [

      "fullstack",
      "full stack",
      "fullstack developer",
      "full stack developer",
      "fullstack engineer",
      "software developer",
      "application engineer",
      "product engineer",
      "solutions engineer",
      "platform consultant",
      "experience platform consultant",
      "principal engineer",
      "principal software engineer",
      "lead engineer"

    ],

    skills: [

      "angular",
      "react",
      "node",
      "java",
      "mongodb",
      "mysql",
      "typescript",
      "rest api",
      "graphql"

    ],

  },


  /* =========================================================
  DESIGN / UIUX
  ========================================================= */

  design: {

    roles: [

      "ui designer",
      "ux designer",
      "ui/ux designer",
      "product designer",
      "graphic designer",
      "visual designer",
      "web designer",
      "ux researcher",
      "interaction designer",
      "experience designer",
      "design consultant"

    ],

    skills: [

      "figma",
      "sketch",
      "adobe xd",
      "photoshop",
      "wireframe",
      "wireframing",
      "prototyping",
      "design systems",
      "responsive design",
      "uiux"

    ],

  },


  /* =========================================================
  DEVOPS / INFRA
  ========================================================= */

  devops: {

    roles: [
      "devops",
      "devops engineer",
      "site reliability engineer",
      "sre engineer",
      "platform operations engineer",
      "infrastructure engineer"

    ],

    skills: [

      "docker",
      "kubernetes",
      "aws",
      "azure",
      "terraform",
      "jenkins",
      "ci/cd"

    ],

  },


  /* =========================================================
  DATA / AI
  ========================================================= */

  data: {

    roles: [

      "data engineer",
      "data scientist",
      "machine learning engineer",
      "ai engineer",
      "etl developer",
      "analytics engineer"

    ],

    skills: [

      "python",
      "spark",
      "hadoop",
      "ml",
      "tensorflow",
      "pytorch"

    ],

  },


  /* =========================================================
  MOBILE
  ========================================================= */

  mobile: {

    roles: [

      "mobile developer",
      "android developer",
      "ios developer",
      "app developer",
      "flutter developer",
      "react native developer"

    ],

    skills: [

      "kotlin",
      "swift",
      "flutter",
      "react native"

    ],

  },


  /* =========================================================
  QA / TESTING
  ========================================================= */

  qa: {

    roles: [
      "qa engineer",
      "test engineer",
      "automation tester",
      "qa analyst",
      "sdet"

    ],

    skills: [

      "selenium",
      "cypress",
      "testing",
      "playwright",
      "jest"

    ],

  },


  /* =========================================================
  CLOUD
  ========================================================= */

  cloud: {

    roles: [
      "cloud engineer",
      "aws engineer",
      "cloud architect",
      "cloud consultant"

    ],

    skills: [
      "aws",
      "azure",
      "gcp",
      "cloud infrastructure"

    ],

  },


  /* =========================================================
  SECURITY
  ========================================================= */

  security: {

    roles: [
      "security engineer",
      "cyber security",
      "information security analyst",
      "application security engineer"

    ],

    skills: [
      "penetration testing",
      "ethical hacking",
      "owasp",
      "security auditing"

    ],

  }

};

const roleRelationshipOntology = {

  "html developer": {
    exact: [
      "html developer",
      "html engineer",
      "html css developer",
      "css developer",
      "markup developer",
      "responsive web developer",
      "landing page developer",
      "web template developer",
      "static web developer",
      "website developer"
    ],

    adjacent: [
      "frontend developer",
      "frontend engineer",
      "ui developer",
      "web developer",
      "angular developer",
      "react developer",
      "javascript developer",
      "full stack developer"
    ]
  },

  "frontend developer": {
    exact: [
      "frontend developer",
      "front end developer",
      "frontend engineer",
      "ui developer",
      "web developer",
      "angular developer",
      "react developer",
      "vue developer",
      "javascript developer",
      "typescript developer"
    ],

    adjacent: [
      "html developer",
      "css developer",
      "ui/ux designer",
      "product designer",
      "full stack developer",
      "software engineer"
    ]
  },

  "backend developer": {
    exact: [
      "backend developer",
      "backend engineer",
      "api developer",
      "server side developer",
      "java developer",
      "python developer",
      "node developer"
    ],

    adjacent: [
      "full stack developer",
      "software engineer",
      "platform engineer"
    ]
  },

  "full stack developer": {
    exact: [
      "full stack developer",
      "fullstack developer",
      "software engineer",
      "software developer",
      "application engineer"
    ],

    adjacent: [
      "frontend developer",
      "backend developer",
      "angular developer",
      "node developer"
    ]
  },

  "ui/ux designer": {
    exact: [
      "ui designer",
      "ux designer",
      "ui/ux designer",
      "product designer",
      "web designer"
    ],

    adjacent: [
 "ui developer"
]
  }

};


function normalizeRole(role = "") {
  return role
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getRoleRelationshipScore(jdRole = "", candidateRole = "") {
  const jd = normalizeRole(jdRole);
  const candidate = normalizeRole(candidateRole);

  if (!jd || !candidate) {
    return {
      score: 30,
      type: "unknown"
    };
  }

  if (jd === candidate) {
    return {
      score: 100,
      type: "exact"
    };
  }

  const config =
    roleRelationshipOntology[jd];

  if (!config) {
    return {
      score: 40,
      type: "fallback"
    };
  }

  if (
    config.exact.some(r =>
      normalizeRole(r) === candidate
    )
  ) {
    return {
      score: 85,
      type: "equivalent"
    };
  }

  if (
    config.adjacent.some(r =>
      normalizeRole(r) === candidate
    )
  ) {
    return {
      score: 40,
      type: "adjacent"
    };
  }

  return {
    score: 20,
    type: "mismatch"
  };
}

async function getAIRoleRelationshipScore(jdRole = "", candidateRole = "") {
  try {
    const jd = normalizeRole(jdRole);
    const candidate = normalizeRole(candidateRole);

    if (!jd || !candidate) {
      return {
        score: 30,
        relation: "unknown",
        explanation: "Role missing"
      };
    }

    // 1. CHECK CACHE
    const [rows] = await DB.execute(
      `
      SELECT score, relation, explanation
      FROM role_relationship_cache
      WHERE jd_role = ? AND candidate_role = ?
      LIMIT 1
      `,
      [jd, candidate]
    );

    if (rows.length) {
      return rows[0];
    }

    // 2. AI CHECK
    const prompt = `
Compare these job roles.

Role 1: ${jdRole}
Role 2: ${candidateRole}

Return ONLY JSON:

{
  "score": 0,
  "relation": "exact|adjacent|mismatch",
  "explanation": ""
}
`;

    const res = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
      {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        }
      }
    );

    let raw =
      res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    raw = raw.replace(/```json/g, "").replace(/```/g, "").trim();

    const parsed = JSON.parse(raw);

    // 3. SAVE CACHE
    await DB.execute(
      `
      INSERT INTO role_relationship_cache
      (jd_role, candidate_role, score, relation, explanation)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
      score = VALUES(score),
      relation = VALUES(relation),
      explanation = VALUES(explanation)
      `,
      [
        jd,
        candidate,
        parsed.score || 30,
        parsed.relation || "unknown",
        parsed.explanation || ""
      ]
    );

    return parsed;

  } catch (err) {
  console.log("AI ROLE MATCH ERROR:", err.message);

  const localRoleMatch =
    getRoleRelationshipScore(
      jdRole,
      candidateRole
    );

  return {
    score: localRoleMatch.score,
    relation: localRoleMatch.type,
    explanation: "Node fallback role matching"
  };
}
}


async function getAISkillEvidenceScore(jdRole = "", user) {
  try {
    const prompt = `
You are an ATS evaluator.

Check whether this candidate has REAL technical evidence for the requested role.

Requested Role:
${jdRole}

Candidate Role:
${user.user_position || ""}

Candidate Skills:
${user.allSkills || ""}

Resume:
${(user.resume_text || "").slice(0, 3000)}

Return ONLY JSON:

{
  "hasEvidence": true,
  "score": 0,
  "reason": ""
}

Rules:
- score = 0 to 100
- true only if strong technical evidence exists
- UI designer should NOT qualify for Angular developer unless Angular project evidence exists
- frontend role requires Angular/React/Vue/JS/TS evidence
- backend role requires Node/Java/Python/API evidence
- fullstack requires frontend + backend evidence
`;

    const res = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
      {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        }
      }
    );

    let raw =
      res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    raw = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(raw);

  } catch (err) {
    return {
      hasEvidence: false,
      score: 0,
      reason: "AI evidence check failed"
    };
  }
}


function calculateRoleScore(userRole = "", searchRole = "") {

  const normalizeRole = (r = "") =>
    r.toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .replace("uxui", "uiux");

  const user = normalizeRole(userRole);
  const search = normalizeRole(searchRole);

  if (!user || !search) return 30;

  if (user === search) return 100;

  if (
    user.includes(search) ||
    search.includes(user)
  ) {
    return 80;
  }

  const userCat = getRoleCategory(userRole);
  const searchCat = getRoleCategory(searchRole);

  if (
    (userCat === "fullstack" && searchCat === "frontend") ||
    (userCat === "frontend" && searchCat === "fullstack")
  ) {
    return 75;
  }

  if (
    (userCat === "fullstack" && searchCat === "backend") ||
    (userCat === "backend" && searchCat === "fullstack")
  ) {
    return 75;
  }

  if (
    userCat &&
    searchCat &&
    userCat === searchCat
  ) {
    return 70;
  }

  return 20;   // VERY IMPORTANT DEFAULT
}

function extractRoleFromSearch(text = "") {
  text = normalizeWords(
  text.toLowerCase().split(/\s+/)
).join(" ");

const knownRoles = [
  "html css developer",
  "html developer",
  "css developer",
  "markup developer",
  "responsive web developer",
  "landing page developer",
  "web template developer",

  "web developer",
  "frontend developer",
  "frontend engineer",
  "ui developer",
  "angular developer",
  "react developer",
  "javascript developer",
  "full stack developer",
  "fullstack developer",
  "backend developer",
  "backend engineer",
  "api developer",
  "node developer",
  "java developer",
  "software engineer",
  "software developer",
  "ui designer",
  "ux designer",
  "product designer"
];



  for (const role of knownRoles) {
    if (text.includes(role)) {
      return role;
    }
  }

  return ""; // fallback
}

function parseSearchText(text = "") {
  text = normalizeWords(
    text.toLowerCase().split(/\s+/)
  ).join(" ");

  // 🎯 ROLE DETECTION
const knownRoles = [
  "html css developer",
  "html developer",
  "css developer",
  "markup developer",
  "responsive web developer",
  "landing page developer",
  "web template developer",

  "web developer",
  "frontend developer",
  "frontend engineer",
  "ui developer",
  "angular developer",
  "react developer",
  "javascript developer",
  "full stack developer",
  "fullstack developer",
  "backend developer",
  "backend engineer",
  "api developer",
  "node developer",
  "java developer",
  "software engineer",
  "software developer",
  "ui designer",
  "ux designer",
  "product designer"
];

  let role = "";
  for (const r of knownRoles) {
    if (text.includes(r)) {
      role = r;
      break;
    }
  }

  // 🎯 SKILL EXTRACTION
  const skillKeywords = [
    "angular",
    "react",
    "node",
    "mysql",
    "mongodb",
    "api",
    "rest",
    "java",
    "python",
    "html",
    "css",
  ];

  const skills = skillKeywords.filter((skill) => text.includes(skill));

  // 🎯 EXPERIENCE EXTRACTION
  let experience = null;
  const expMatch = text.match(/(\d+)\s*[-–]\s*(\d+)\s*years?/);
  if (expMatch) {
    experience = Number(expMatch[1]); // take min value
  }

  return { role, skills, experience };
}

function getRoleCategory(role = "") {
  role = role.toLowerCase();

  for (const category in roleOntology) {
    const roles = roleOntology[category].roles; // ✅ FIX

    if (roles.some((r) => role.includes(r))) {
      return category;
    }
  }

  return null;
}



// Not used in current code but can be integrated for better skill matching
function extractSkillsFromResume(resumeText, searchWords) {
  const text = (resumeText || "").toLowerCase();

  const found = [];

  searchWords.forEach((word) => {
    if (word && new RegExp(`\\b${word}\\b`, "i").test(text)) {
      found.push(word);
    }
  });

  return [...new Set(found)];
}


/* =========================================================
COSINE SIMILARITY
========================================================= */

function cosineSimilarity(a = [], b = []) {
  if (!a.length || !b.length) return 0;

  let dot = 0,
    na = 0,
    nb = 0;
  const min = Math.min(a.length, b.length);

  for (let i = 0; i < min; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }

  if (!na || !nb) return 0;

  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}



function hasProjectEvidence(resumeText = "") {
  const text = resumeText.toLowerCase();

const indicators = [
  "project",
  "projects",
  "developed",
  "built",
  "implemented",
  "created",
  "designed",
  "worked on",
  "client",
  "production",
  "application",
  "system",
  "module",
  "feature",
  "website",
  "portal",
  "dashboard",
  "integration",
  "migration"
];

  return indicators.some(word => text.includes(word));
}


function getProjectStrength(resumeText = "") {
  const text = resumeText.toLowerCase();

  let score = 0;

  if (text.includes("developed")) score += 20;
  if (text.includes("implemented")) score += 20;
  if (text.includes("project")) score += 15;
  if (text.includes("team")) score += 10;
  if (text.includes("client")) score += 15;

  return score;
}





/* =========================================================
VECTOR SEARCH (SQL UNCHANGED)
========================================================= */

async function vectorCandidateSearch(queryEmbedding) {
  const [rows] = await DB.execute(`
    SELECT 
    U.user_id,
    MAX(U.name) AS name,
    MAX(U.email) AS email,
    MAX(U.mobile) AS mobile,

    MAX(B.full_name) AS full_name,
    MAX(B.cur_location) AS cur_location,
    MAX(B.user_position) AS user_position,
    MAX(B.jobExpyears) AS user_exp_y,
    MAX(B.jobExpMonths) AS user_exp_m,
    MAX(B.cur_company) AS curr_company,
    MAX(B.pre_location) AS user_pre_locations,
    MAX(B.notice_period) AS notice_period,
    MAX(B.resume_upload) AS resume_upload,
    MAX(B.job_type) AS jobType,
    MAX(B.cur_salary) AS CurrSalary,
    MAX(B.exp_salary) AS expSalary,
    MAX(B.user_img) AS profileimg,

    MAX(U.updated_at) AS lastUpdated,

    GROUP_CONCAT(DISTINCT CONCAT(
      K.soft_name,' (',K.exp_years,'y ',K.exp_months,'m)'
    ) SEPARATOR ', ') AS skill_details,

    GROUP_CONCAT(
      DISTINCT KS.skill_name
      ORDER BY KS.skill_name SEPARATOR ', '
    ) AS key_skills,

    TRIM(BOTH ', ' FROM CONCAT_WS(', ',
      GROUP_CONCAT(DISTINCT K.soft_name),
      GROUP_CONCAT(DISTINCT KS.skill_name)
    )) AS allSkills,

    MAX(R.resume_text) AS resume_text,
    MAX(R.embedding) AS embedding,

    MAX(CAV.trust_score) AS trust_score,
    MAX(CAV.verification_status) AS verification_status,
    MAX(CAV.risk_flags) AS risk_flags

    FROM users U
    JOIN basic_details B ON U.user_id = B.users_id

    LEFT JOIN skill_details K ON K.users_id = U.user_id
    LEFT JOIN keyskills KS ON KS.users_id = U.user_id
    LEFT JOIN resumes R ON R.users_id = U.user_id

    LEFT JOIN candidate_auto_verification CAV
      ON CAV.user_id = U.user_id

    WHERE R.embedding IS NOT NULL

    GROUP BY U.user_id
    ORDER BY lastUpdated DESC
    LIMIT 500
  `);

  const results = [];

  for (const user of rows) {
    try {
      const emb = JSON.parse(user.embedding);
      const similarity = cosineSimilarity(queryEmbedding, emb);

      if (similarity > 0.02) {
        results.push({
          ...user,
          aiSimilarity: similarity,
        });
      }
    } catch {}
  }

  return results.sort((a, b) => b.aiSimilarity - a.aiSimilarity);
}


async function fallbackCandidateSearch() {
  const [rows] = await DB.execute(`
    SELECT 
    U.user_id,
    MAX(U.name) AS name,
    MAX(U.email) AS email,
    MAX(U.mobile) AS mobile,

    MAX(B.full_name) AS full_name,
    MAX(B.cur_location) AS cur_location,
    MAX(B.user_position) AS user_position,
    MAX(B.jobExpyears) AS user_exp_y,
    MAX(B.jobExpMonths) AS user_exp_m,
    MAX(B.cur_company) AS curr_company,
    MAX(B.pre_location) AS user_pre_locations,
    MAX(B.notice_period) AS notice_period,
    MAX(B.resume_upload) AS resume_upload,
    MAX(B.job_type) AS jobType,
    MAX(B.cur_salary) AS CurrSalary,
    MAX(B.exp_salary) AS expSalary,
    MAX(B.user_img) AS profileimg,

    MAX(U.updated_at) AS lastUpdated,

    GROUP_CONCAT(DISTINCT CONCAT(
      K.soft_name,' (',K.exp_years,'y ',K.exp_months,'m)'
    ) SEPARATOR ', ') AS skill_details,

    GROUP_CONCAT(
      DISTINCT KS.skill_name
      ORDER BY KS.skill_name SEPARATOR ', '
    ) AS key_skills,

    TRIM(BOTH ', ' FROM CONCAT_WS(', ',
      GROUP_CONCAT(DISTINCT K.soft_name),
      GROUP_CONCAT(DISTINCT KS.skill_name)
    )) AS allSkills,

    MAX(R.resume_text) AS resume_text,
    NULL AS embedding,
    0 AS aiSimilarity,

    MAX(CAV.trust_score) AS trust_score,
    MAX(CAV.verification_status) AS verification_status,
    MAX(CAV.risk_flags) AS risk_flags

    FROM users U
    JOIN basic_details B ON U.user_id = B.users_id

    LEFT JOIN skill_details K ON K.users_id = U.user_id
    LEFT JOIN keyskills KS ON KS.users_id = U.user_id
    LEFT JOIN resumes R ON R.users_id = U.user_id

    LEFT JOIN candidate_auto_verification CAV
      ON CAV.user_id = U.user_id

    GROUP BY U.user_id
    ORDER BY lastUpdated DESC
    LIMIT 200
  `);

  return rows || [];
}


/* =========================================================
rejected candidate suggestion (VERY BASIC VERSION - CAN BE ENHANCED WITH AI)
========================================================= */
function getSuggestion(user, keyword, missingSkills = []) {
  const role = user.user_position?.toLowerCase() || "";

  // 🔥 Role fallback
  if (role.includes("frontend")) {
    return "Better suited for Frontend roles";
  }

  if (role.includes("backend")) {
    return "Better suited for Backend roles";
  }

  if (role.includes("full stack")) {
    return "Consider for Full Stack positions";
  }

  if (role.includes("designer")) {
    return "Better suited for UI/UX roles";
  }

  // 🔥 Skill-based suggestion
  if (missingSkills.length > 0) {
    return `Needs ${missingSkills.slice(0, 2).join(", ")}`;
  }

  return "Close match – consider relaxing filters";
}



/* =========================================================
DYNAMIC THRESHOLD
========================================================= */

function getDynamicThreshold(keyword, finalSkills, finalExp) {
  let base = 0.08;

  if (finalSkills.length >= 3) base -= 0.02;
  if (finalExp >= 5) base -= 0.01;
  if (keyword.length > 20) base -= 0.01;

  return Math.max(base, 0.05);
}

/* =========================================================
MATCH LEVEL
========================================================= */

function getMatchLevel(score) {
  if (score >= 85) return "TOP MATCH";
  if (score >= 70) return "STRONG MATCH";
  if (score >= 50) return "GOOD MATCH";
  if (score >= 30) return "LOW MATCH";
  return "REJECT";
}

/* =========================================================
SKILL SCORE ENGINE
========================================================= */
function calculateSkillScore(candidateSkillList, requiredSkills, user) {
  if (!requiredSkills.length) return 0;

  const resumeText =
    (user?.resume_text || "")
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ");

  let matchedCount = 0;

  requiredSkills.forEach((skill) => {
    const normalizedSkill =
      normalizeSkillAlias(skill.toLowerCase());

    const matched =
      candidateSkillList.some(cs => {
        const candidateSkill =
          normalizeSkillAlias(
            cs.toLowerCase()
          );

        return (
          candidateSkill === normalizedSkill ||
          (
            normalizedSkill.length >= 4 &&
            candidateSkill.includes(normalizedSkill)
          )
        );
      });

    const resumeMatched =
      new RegExp(`\\b${normalizedSkill}\\b`, "i")
        .test(resumeText);

    if (matched || resumeMatched) {
      matchedCount++;
    }
  });

  return Math.round(
    (matchedCount / requiredSkills.length) * 100
  );
}

/* =========================Get suggestion type================================*/

function getSuggestionType(skillScore, roleScore, finalScore) {
  if (skillScore < 50) return "skill_gap";
  if (roleScore < 60) return "role_mismatch";
  if (finalScore < 60) return "low_experience";
  return "close_match";
}

/* ========================= Generate Suggestion Message================================*/
function generateSuggestionMessage({
  user,
  matchedSkills,
  missingSkills,
  finalScore,
  roleScore,
  skillScore,
}) {
  if (skillScore < 50) {
    return `Missing ${missingSkills.slice(0, 2).join(", ")}`;
  }

  if (roleScore < 60) {
    return "Different role but transferable skills";
  }

  if (finalScore < 60) {
    return "Slightly less experience";
  }

  return "Strong candidate with minor gaps";
}
/* ========================= Get Why Suggested (Detailed Explanation)================================*/
function getWhySuggested({
  user,
  matchedSkills,
  resumeMatchedSkills = [],
  missingSkills,
  roleScore,
  skillScore,
  finalScore
}) {

  const matched = [
    ...new Set([
      ...matchedSkills,
      ...resumeMatchedSkills
    ])
  ];

  // ✅ Strong profile
  if (finalScore >= 75) {
    return `${user.user_position} with ${user.user_exp_y}+ years experience matches key skills like ${matched.slice(0,3).join(", ")}.`;
  }

  // ✅ Good partial match
  if (matched.length >= 2) {

    if (missingSkills.length > 0) {
      return `${user.user_position} has relevant experience and skills in ${matched.slice(0,3).join(", ")}, but missing ${missingSkills.slice(0,2).join(", ")}.`;
    }

    return `${user.user_position} has relevant skills in ${matched.slice(0,3).join(", ")} and is a close match for this role.`;
  }

  // ✅ Related role
  if (roleScore >= 50) {
    return `${user.user_position} has transferable experience and related technical skills.`;
  }

  // ✅ Low experience
  if (finalScore < 60) {
    return `${user.user_position} has relevant skills but lower ATS alignment score.`;
  }

  // ✅ fallback
  return `Candidate has some relevant skills and may fit similar roles.`;
}

// Not currently used but can be integrated for better ranking of passive candidates
function calculatePassiveScore(candidate) {
  let score = 0;

  const daysSinceUpdate =
    (Date.now() - new Date(candidate.lastUpdated)) / (1000 * 60 * 60 * 24);

  if (daysSinceUpdate < 7) score += 40;
  else if (daysSinceUpdate < 30) score += 25;

  if (candidate.user_exp_y >= 3) score += 20;

  if (candidate.notice_period <= 30) score += 20;

  if (candidate.profileimg) score += 10;

  return Math.min(score, 100);
}
/* ========================= Get AI Explanation (Using Gemini)================================*/

function getSkillConfidence(skill, resumeText, experienceYears) {
  const text = resumeText.toLowerCase();

  if (experienceYears >= 2 && text.includes(skill)) {
    return 1.0; // strong
  }

  if (text.includes("project") && text.includes(skill)) {
    return 0.6; // medium
  }

  if (text.includes(skill)) {
    return 0.3; // weak
  }

  return 0;
}

function generateSkillConfidenceMap(
  skills = [],
  resumeText = "",
  expYears = 0
) {
  const result = {};

  skills.forEach(skill => {
    result[skill] = Math.round(
      getSkillConfidence(
        skill,
        resumeText,
        expYears
      ) * 100
    );
  });

  return result;
}

// Not currently used but can be integrated for better candidate summaries in regular and advanced AI plans
async function generateAIExplanation(data) {
  try {
    const prompt = `
You are an ATS recruiter assistant.

RULES:
- Max 25 words
- One or two short sentences
- No assumptions
- Use ONLY given data
- Be precise and recruiter-friendly

Explain candidate-job match including:
1. Skills match
2. Experience relevance
3. Role alignment
4. Missing skills (if any)

Search Role: ${data.searchQuery}

Candidate Details:
Role: ${data.role}
Experience: ${data.experience} years
Skills: ${data.skills}

Matched Skills: ${data.matchedSkills.join(", ") || "None"}
Missing Skills: ${data.missingSkills.join(", ") || "None"}

OUTPUT FORMAT EXAMPLE:
Frontend Developer with 5 yrs matches Angular, React. Missing Node.js.
`;

    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
      }
    );

    return res?.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

  } catch (err) {
    console.error("AI ERROR:", err.message);

    // 🔥 SMART FALLBACK (improved)
    return `${data.role} (${data.experience} yrs) matches ${
      data.matchedSkills.join(", ") || "core skills"
    }. Missing ${data.missingSkills.join(", ") || "none"}.`;
  }
}

async function generateAIRejectionText(data) {
  try {
    const prompt = `
Explain why this candidate is NOT suitable.

Rules:
- Max 12 words
- One sentence
- No assumptions

Candidate: ${data.role}
Experience: ${data.experience}
Matched: ${data.matchedSkills.join(", ")}
Missing: ${data.missingSkills.join(", ")}

Output:
`;

    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        }
      }
    );

    return res?.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

  } catch {
    return "Not a suitable match";
  }
}

// Not currently used but can be integrated for better detection of fake skill profiles and to adjust candidate scores accordingly

function calculateFakeScore(
  user,
  skillScore,
  roleScore,
  candidateSkillList,
  resumeText
) {

  let risk = 0;
  const flags = [];
  const duplicateResume =
  user.duplicateResume || false;

const fakeEmail =
  hasFakeEmail(user.email || "");

const impossibleExperience =
  hasImpossibleExperience(
    user,
    resumeText
  );

  const expYears = Number(user.user_exp_y || 0);
  const text = (resumeText || "").toLowerCase();

  /* =========================================
   DUPLICATE RESUME
========================================= */

if (duplicateResume) {
  risk += 40;
  flags.push("Duplicate resume detected");
}

  /* =========================================
     TOO MANY SKILLS FOR EXPERIENCE
  ========================================= */

  if (candidateSkillList.length > 12 && expYears <= 1) {
    risk += 20;
    flags.push("Too many skills for low experience");
  }

  /* =========================================
     HIGH SKILL SCORE BUT NO EXPERIENCE
  ========================================= */

  if (expYears === 0 && skillScore > 70) {
    risk += 25;
    flags.push("High skill score with no experience");
  }

  /* =========================================
   FAKE EMAIL
========================================= */

if (fakeEmail) {
  risk += 15;
  flags.push("Disposable email detected");
}

  /* =========================================
     PROJECT EVIDENCE
  ========================================= */

  const hasProjects = hasProjectEvidence(text);

  if (!hasProjects && candidateSkillList.length > 8) {
    risk += 20;
    flags.push("No project evidence");
  }

  const projectStrength = getProjectStrength(text);

  if (projectStrength < 20 && candidateSkillList.length > 8) {
    risk += 15;
    flags.push("Weak project evidence");
  }

  /* =========================================
     KEYWORD STUFFING
  ========================================= */

  if (isKeywordStuffing(text)) {
    risk += 20;
    flags.push("Keyword stuffing detected");
  }

  /* =========================================
     ROLE MISMATCH
  ========================================= */


const hasResumeRoleEvidence =
  /frontend|web developer|angular|react|html|css|ui developer/i.test(
    `${user.user_position || ""} ${resumeText || ""}`
  );

if (roleScore < 40 && !hasResumeRoleEvidence) {

  risk += 20;

  flags.push("Role mismatch");
}

/* =========================================
   IMPOSSIBLE EXPERIENCE
========================================= */

if (impossibleExperience) {
  risk += 25;
  flags.push("Impossible experience claims");
}

  /* =========================================
     TOO MANY ADVANCED SKILLS
  ========================================= */

  const advancedSkills = [
    "aws",
    "kubernetes",
    "microservices",
    "terraform",
    "docker",
    "system design",
    "machine learning",
    "ai",
    "devops"
  ];

  const advancedCount = advancedSkills.filter(skill =>
    candidateSkillList.some(cs => cs.includes(skill))
  ).length;

  if (advancedCount >= 5 && expYears < 2) {
    risk += 25;
    flags.push("Unrealistic advanced skill combination");
  }

  /* =========================================
     GENERIC AI RESUME LANGUAGE
  ========================================= */

  const genericPhrases = [
    "highly motivated",
    "results driven",
    "team player",
    "hard working",
    "dynamic professional"
  ];

  const genericCount = genericPhrases.filter(p =>
    text.includes(p)
  ).length;

  if (genericCount >= 3) {
    risk += 10;
    flags.push("Generic AI-generated resume language");
  }

  /* =========================================
     NO NUMBERS / METRICS
  ========================================= */

  const hasMetrics = /\d+%|\d+\s*users|\d+\s*projects/i.test(text);

 const strongProjectEvidence =
  text.includes("developed") ||
  text.includes("implemented") ||
  text.includes("designed") ||
  text.includes("integrated") ||
  text.includes("built") ||
  text.includes("created");

if (
  !hasMetrics &&
  !strongProjectEvidence &&
  expYears >= 7 &&
  candidateSkillList.length < 5
)  {
  risk += 5;
  flags.push("Limited measurable project impact");
}

  /* =========================================
     FINAL
  ========================================= */

  risk = Math.min(risk, 100);

  return {
    fakeScore: risk,
    flags
  };
}



function generateRejectionReason({
  skillScore,
  roleScore,
  experienceScore,
  missingSkills,
  user,
  fakeScore
}) {
  const reasons = [];

  // 🔴 Missing skills
  if (missingSkills && missingSkills.length > 0) {
    reasons.push(`Missing ${missingSkills.slice(0, 2).join(", ")}`);
  }



  // 🔴 Low experience
  if (user.user_exp_y < 2) {
    reasons.push("Low experience");
  }

  // 🔴 Fake / risky profile
  if (fakeScore > 50) {
    reasons.push("Profile appears inconsistent");
  }

  // 🔴 Weak skill score
  if (skillScore < 40) {
    reasons.push("Low skill match");
  }

  return reasons.length > 0
    ? reasons.join(" | ")
    : "Not a strong match";
}

function generateRejectionAI({
 user,
  roleScore,
  skillScore,
  missingSkills,
  fakeScore,
  matchedSkills,
  resumeMatchedSkills,
  requiredSkills,
  allMatchedSkills,
}) {
  const reasons = [];

  // 🔴 Role mismatch
  if (roleScore < 60) {
    reasons.push(
      `Role mismatch: Candidate is ${user.user_position}`
    );
  }

  // 🔴 Missing skills
  if (missingSkills && missingSkills.length > 0) {
    reasons.push(
      `Missing key skills: ${missingSkills.slice(0, 3).join(", ")}`
    );
  }

  // 🔴 Low skill match
  if (skillScore < 40) {
    reasons.push("Low skill match");
  }

  // 🔴 Fake / risky profile
  if (fakeScore > 50) {
    reasons.push("Profile appears inconsistent");
  }

  // 🔴 Weak experience
  if (user.user_exp_y < 2) {
    reasons.push("Insufficient experience");
  }

  // 🔴 Partial match case
  if (
    matchedSkills.length > 0 &&
    requiredSkills &&
    allMatchedSkills.length < requiredSkills.length
  ) {
    reasons.push("Partial skill match");
  }
  

  return reasons.length > 0
    ? reasons.join(" | ")
    : "Not a strong match";
}


function isKeywordStuffing(text = "") {
  const words = text.toLowerCase().split(/\s+/);
  const freq = {};

  words.forEach(w => {
    freq[w] = (freq[w] || 0) + 1;
  });


  return Object.values(freq).some(
  count => count > words.length * 0.30

);
}

function generateResumeHash(resumeText = "") {
  const normalized = resumeText
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  return crypto
    .createHash("sha256")
    .update(normalized)
    .digest("hex");
}

async function isDuplicateResume(
  resumeText = "",
  currentUserId = null
) {
  try {
    if (!resumeText) return false;

    const hash = generateResumeHash(resumeText);

    const [rows] = await DB.execute(
      `
      SELECT users_id
      FROM resumes
      WHERE resume_hash = ?
      AND users_id != ?
      LIMIT 1
      `,
      [hash, currentUserId || 0]
    );

    return rows.length > 0;

  } catch (err) {
    console.log(
      "Duplicate resume check failed:",
      err.message
    );
    return false;
  }
}

function hasFakeEmail(email = "") {
  const disposableDomains = [
    "mailinator.com",
    "tempmail.com",
    "10minutemail.com",
    "guerrillamail.com",
    "fakeinbox.com"
  ];

  const lower = email.toLowerCase();

  return disposableDomains.some(domain =>
    lower.includes(domain)
  );
}

function hasImpossibleExperience(
  user,
  resumeText = ""
) {
  const totalExp =
    Number(user.user_exp_y || 0);

  const text =
    resumeText.toLowerCase();

  const impossibleTechClaims = [
    { skill: "react", maxYears: 13 },
    { skill: "angular", maxYears: 14 },
    { skill: "nextjs", maxYears: 9 },
    { skill: "kubernetes", maxYears: 10 }
  ];

  for (const item of impossibleTechClaims) {
    const regex = new RegExp(
      `(\\d+)\\+?\\s*(years|yrs).*${item.skill}`,
      "i"
    );

    const match = text.match(regex);

    if (match) {
      const claimedYears =
        Number(match[1]);

      if (
        claimedYears > item.maxYears ||
        claimedYears > totalExp
      ) {
        return true;
      }
    }
  }

  return false;
}

function calculateVerificationScore(
  user,
  fakeScore,
  aiScore,
  resumeText
) {

  let score = 50;

  const text = (resumeText || "").toLowerCase();

  /* =========================================
     AI CONFIDENCE
  ========================================= */

  if (aiScore > 0.5) score += 20;
  else if (aiScore > 0.3) score += 10;


  /* =========================================
     EXPERIENCE
  ========================================= */

  if (user.user_exp_y >= 5) score += 20;
  else if (user.user_exp_y >= 2) score += 10;

  /* =========================================
     PROJECT STRENGTH
  ========================================= */

  const projectStrength = getProjectStrength(text);

  if (projectStrength >= 40) score += 15;

  /* =========================================
     LINKS / PORTFOLIO
  ========================================= */

  if (
    text.includes("github") ||
    text.includes("linkedin") ||
    text.includes("portfolio")
  ) {
    score += 10;
  }

  /* =========================================
     PENALIZE FAKE SCORE
  ========================================= */

  score -= fakeScore * 0.6;

  /* =========================================
     FINAL
  ========================================= */

  score = Math.max(0, Math.min(score, 100));

  return Math.round(score);
}

/* =========================================================
AI JD PARSER
========================================================= */

async function parseJobDescriptionAI(jdText = "") {

  try {

    const prompt = `
You are an ATS parser.

Extract:
1. Role
2. Skills
3. Experience
4. Location

Rules:
- Return ONLY JSON
- No markdown
- No explanation

Example:
{
  "role":"Angular Developer",
  "skills":["Angular","TypeScript","REST API"],
  "experience":5,
  "location":"Hyderabad"
}

JD:
${jdText}
`;

    const res = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
      {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        }
      }
    );

    const raw =
      res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    const cleaned = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);

  } catch (err) {

    console.log("JD PARSER ERROR:", err.message);

    return parseJobDescriptionNode(jdText);
  }
}

async function parseSmartSearchAI(searchText) {
  try {
    if (!searchText || !searchText.trim()) {
      return {
        role: "",
        mandatorySkills: [],
        preferredSkills: [],
        experience: 0,
        location: "",
        wantsProjectExperience: false
      };
    }

    const prompt = `
Extract recruiter hiring intent from this search query.

Return ONLY valid JSON.

Format:
{
  "role": "",
  "mandatorySkills": [],
  "preferredSkills": [],
  "experience": 0,
  "location": "",
  "wantsProjectExperience": false
}

Rules:
- role = target job role
- mandatorySkills = must-have skills
- preferredSkills = optional nice-to-have skills
- experience = numeric years only
- location = city if mentioned
- wantsProjectExperience = true if recruiter mentions project / product / real experience

Search Query:
"${searchText}"
`;

    const res = await axios.post(
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
  {
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ]
  },
  {
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY
    }
  }
);

let text =
  res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    const parsed = JSON.parse(text);

    return {
      role: parsed.role || "",
      mandatorySkills: parsed.mandatorySkills || [],
      preferredSkills: parsed.preferredSkills || [],
      experience: parsed.experience || 0,
      location: parsed.location || "",
      wantsProjectExperience:
        parsed.wantsProjectExperience || false
    };

  } catch (error) {
  console.error("Smart Search AI Parse Error:", error);
  return parseSmartSearchNode(searchText);
}
}

function parseSmartSearchNode(searchText) {

  let text = (searchText || "").toLowerCase();

  text = text
    .replace(/\bdeveloer\b/g, "developer")
    .replace(/\bfronend\b/g, "frontend")
    .replace(/\bjavascipt\b/g, "javascript");

  const matchedSkills = extractKnownSkills(text);

  const role = extractRoleFromSearch(text);

  const expMatch =
    text.match(/(\d+)\s*(year|years|yrs)/i);

  const wantsProjectExperience =
    /project|projects|real project|live project|production/i.test(text);

  return {
    role,
    mandatorySkills: matchedSkills,
    preferredSkills: [],
    experience: expMatch ? Number(expMatch[1]) : 0,
    location: "",
    wantsProjectExperience
  };
}


function parseJobDescriptionNode(jdText = "") {
  const text = jdText.toLowerCase();

  const role = extractRoleFromSearch(text);
  const skills = extractKnownSkills(text);

  const expMatch =
    text.match(/(\d+)\s*(year|years|yrs)/i);

  return {
    role,
    skills,
    experience: expMatch ? Number(expMatch[1]) : 0,
    location: ""
  };
}

// better candidate summaries and explanations in regular and advanced AI plans

function generateCandidateExplanation(data) {
  const {
    user,
    matchedSkills = [],
    missingSkills = [],
    finalScore = 0,
    roleScore = 0,
    skillScore = 0,
    fakeScore = 0,
    verificationScore = 0,
    strictRoleMismatch = false,
    requiredExp = 0
  } = data;

  const whyMatched = [];
  const whyRejected = [];
  const riskFactors = [];
  let interviewFocusAreas = [];

  // MATCHED SKILLS
  if (
  !strictRoleMismatch &&
  finalScore >= 40 &&
  matchedSkills.length > 0
) {
  whyMatched.push(
    `Matched skills: ${matchedSkills.slice(0, 5).join(", ")}`
  );
}

  // ROLE LOGIC
  if (strictRoleMismatch) {
    whyRejected.push("Role mismatch with JD");
  } else if (roleScore >= 70) {
    whyMatched.push("Strong role alignment");
  }

  // TECHNICAL FIT
  if (skillScore >= 70) {
    whyMatched.push("Strong technical skill relevance");
  }

  // EXPERIENCE
  if (!strictRoleMismatch && user.user_exp_y >= requiredExp) {
   whyMatched.push(`${user.user_exp_y} years relevant experience`);
}

  // VERIFICATION
  if (
  verificationScore >= 70 &&
  !strictRoleMismatch
) {
  whyMatched.push("Verified candidate profile");
}

  // RISKS
  if (missingSkills.length > 0) {
    riskFactors.push(
      `Missing: ${missingSkills.slice(0, 5).join(", ")}`
    );
  }

  if (missingSkills.length > 0) {
    interviewFocusAreas.push(...missingSkills.slice(0, 5));
  }

  const uniqueInterviewFocusAreas = [...new Set(interviewFocusAreas)];

  if (fakeScore > 40) {
    riskFactors.push("Potential profile authenticity concern");
  }

  if (
    user.notice_period &&
    String(user.notice_period).toLowerCase().includes("60")
  ) {
    riskFactors.push("Long notice period");
  }

  // INTERVIEW FOCUS
  if (missingSkills.length > 0) {
    interviewFocusAreas.push(...missingSkills.slice(0, 3));
  }

  // RECOMMENDATION
  let recommendation = "Low Priority";

  if (strictRoleMismatch) {
    recommendation = "Reject";
  } else if (finalScore >= 85) {
    recommendation = "Strongly Shortlist";
  } else if (finalScore >= 65) {
    recommendation = "Shortlist";
  } else if (finalScore >= 45) {
    recommendation = "Consider";
  }

  return {
    whyMatched,
    whyRejected,
    riskFactors,
    interviewFocusAreas,
    recommendation
  };
}


function getTransferability(roleMatch, skillScore) {
  return {
    transferable:
      roleMatch.score >= 40 &&
      skillScore >= 50,

    transferReason:
      roleMatch.score >= 40
        ? "Related technical background"
        : "Weak transferability"
  };
}

function isStrictRoleMismatch(userRole = "", jdRole = "") {
  const user = userRole.toLowerCase();
  const jd = jdRole.toLowerCase();

  // FRONTEND FAMILY
  if (
    jd.includes("frontend") ||
    jd.includes("angular") ||
    jd.includes("react") ||
    jd.includes("html") ||
    jd.includes("web")
  ) {

   const allowed = [
  "frontend",
  "angular developer",
  "react developer",
  "html developer",
  "web developer",
  "ui developer",
  "software engineer",
  "software developer",
  "full stack",
  "fullstack"
];

    return !allowed.some(role => user.includes(role));
  }

  // BACKEND FAMILY
  if (
    jd.includes("backend") ||
    jd.includes("node") ||
    jd.includes("java")
  ) {
    const allowed = [
      "backend",
      "node developer",
      "java developer",
      "api developer",
      "software engineer",
      "software developer",
      "full stack",
      "fullstack"
    ];

    return !allowed.some(role => user.includes(role));
  }

  // DESIGN FAMILY
  if (
    jd.includes("designer") ||
    jd.includes("ux") ||
    jd.includes("ui/ux")
  ) {
    const allowed = [
      "designer",
      "ui designer",
      "ux designer",
      "product designer"
    ];

    return !allowed.some(role => user.includes(role));
  }

  // FULL STACK
  if (
    jd.includes("full stack") ||
    jd.includes("fullstack")
  ) {
    const allowed = [
      "full stack",
      "fullstack",
      "software engineer",
      "software developer",
      "frontend developer",
      "backend developer"
    ];

    return !allowed.some(role => user.includes(role));
  }

  return false;
}


function getDynamicMandatorySkills(searchMode, jdParsed, parsed, finalSkillsExpanded) {
  // SMART SEARCH
if (searchMode === "smart") {
  return parsed.mandatorySkills || [];
}

  // KEYWORD SEARCH
  if (searchMode === "keyword") {
    return finalSkillsExpanded || [];
  }

  // JD SEARCH
  if (searchMode === "jd") {
    const roleCategory = getRoleCategory(jdParsed.role || "");

    if (!roleCategory || !roleOntology[roleCategory]) {
      return jdParsed.skills || [];
    }

    const roleConfig = roleOntology[roleCategory];

    // NEW STRUCTURE
    if (roleConfig.mandatorySkills?.length) {
      return roleConfig.mandatorySkills;
    }

    // OLD STRUCTURE fallback
    if (roleConfig.skills?.length) {
      return roleConfig.skills.slice(0, 3);
    }

    return jdParsed.skills || [];
  }

  return [];
}



/* =========================================================
SEARCH CONTROLLER
========================================================= */

const SearchCandidate = async (req, res) => {
  try {
    const searchText = req.query.searchText || "";
    const keyword = req.query.keyword || "";
    let location = req.query.location || "";
    const expYear = Number(req.query.expYear || 0);
    const salary = req.query.salary || "";
    const employmentType = req.query.employmentType || "";
    const noticePeriod = req.query.noticePeriod || "";
    const education =req.query.education || "";
    const skills = req.query.skills || [];
    // ✅ SAFE JD TEXT
    const jdText =req.body?.jdText || req.query?.jdText || "";



/* ===============================
 DETECT SEARCH MODE
================================ */


let skillsArray = Array.isArray(skills)
  ? skills
  : typeof skills === "string"
  ? skills.split(",")
  : [];

// ✅ CLEAN INVALID VALUES
skillsArray = skillsArray
  .filter(s => s && s !== "null" && s !== "undefined")
  .map(s => s.toLowerCase().trim());

let searchMode = "keyword";

/* ===============================
 DETECT SEARCH MODE
================================ */

if (jdText?.trim()) {
  searchMode = "jd";
}
else if (searchText?.trim()) {
  searchMode = "smart";
}
else {
  searchMode = "keyword";
}

const isSearchTextMode = searchMode === "smart";

let parsed = {
  role: "",
  mandatorySkills: [],
  preferredSkills: [],
  experience: 0,
  location: "",
  wantsProjectExperience: false
};

let jdParsed = {
  role: "",
  mandatorySkills: [],
  preferredSkills: [],
  optionalSkills: [],
  experience: 0,
  location: ""
};

console.log("SEARCH MODE:", searchMode);



/* ===============================
 SMART SEARCH MODE
================================ */

if (searchMode === "smart") {
  console.log("SEARCH MODE: smart");

  parsed = await parseSmartSearchAI(searchText);

  const roleWords =
    (parsed.role || "")
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

  parsed.mandatorySkills =
    (parsed.mandatorySkills || []).filter(skill => {
      const s = skill.toLowerCase();
      return !(
        roleWords.includes(s) &&
        !["angular","react","vue","node","java","python"].includes(s)
      );
    });

  console.log("SMART AI PARSED:", parsed);

  jdParsed = {
    role: parsed.role || "",
    skills: parsed.mandatorySkills || [],
    experience: parsed.experience || 0,
    location: parsed.location || ""
  };
}

/* ===============================
 JD SEARCH MODE
================================ */

if (searchMode === "jd") {
  jdParsed = await parseJobDescriptionAI(jdText);

  parsed = {
    role: jdParsed.role || "",
    skills: jdParsed.skills || [],
    experience: jdParsed.experience || 0,
    location: jdParsed.location || ""
  };

  if (jdParsed.location) {
    location = jdParsed.location;
  }
}

/* ===============================
 KEYWORD SEARCH MODE
================================ */

if (searchMode === "keyword") {
  parsed = {
    role: keyword || "",
    skills: skillsArray || [],
    experience: expYear || 0,
    location: location || ""
  };

  jdParsed = {};
}



let finalSkills = [];



if (searchMode === "smart") {

  finalSkills = [
    ...(parsed.mandatorySkills || []),
    ...(parsed.preferredSkills || [])
  ];

}
else if (searchMode === "jd") {

  finalSkills = [
    ...(jdParsed.skills || [])
  ];

}
else {

  finalSkills = [
    ...(skillsArray || [])
  ];

}

// 🔥 CLEAN + SPLIT

  finalSkills = (finalSkills || [])
  .flatMap(s => typeof s === "string" ? s.split(",") : [])
  .map(s => s.trim())
  .filter(s => s.length > 0 && s !== "null" && s !== "undefined")
  .map(s => normalizeSkillAlias(s.toLowerCase()));

  if (!finalSkills.length) {
  finalSkills = skillsArray.length
    ? skillsArray
    : extractKnownSkills(keyword);
}

// ✅ DEFINE HERE (VERY IMPORTANT)
let finalSkillsExpanded = [
  ...(finalSkills || []),
  ...(jdParsed.skills || [])
];


const mandatorySkills = getDynamicMandatorySkills(
  searchMode,
  jdParsed,
  parsed,
  finalSkillsExpanded
);


// role matching
const rawJdRole = parsed.role || jdParsed.role || extractRoleFromSearch(searchText) || keyword || "";

let jdRoleText = rawJdRole;

if (/angular|frontend|web/i.test(rawJdRole)) {
  jdRoleText = "frontend developer";
}
else if (/full stack|fullstack/i.test(rawJdRole)) {
  jdRoleText = "full stack developer";
}
else if (/backend|node|java/i.test(rawJdRole)) {
  jdRoleText = "backend developer";
}
else if (/designer|ux|ui/i.test(rawJdRole)) {
  jdRoleText = "ui/ux designer";
}

  

  const searchCategory = getRoleCategory(jdRoleText);


    // 🔥 AUTO ROLE → SKILL MAPPING
const roleSource =
  jdParsed.role ||
  (isSearchTextMode ? parsed.role : keyword);

if (roleSource) {
  const roleCategory = getRoleCategory(roleSource);

 if (roleCategory && roleOntology[roleCategory]) {
  const roleConfig = roleOntology[roleCategory];

  let roleSkills = [];

  // SMART SEARCH → only add supportive skills
  if (searchMode === "smart") {
    roleSkills =
      roleConfig.mandatorySkills || [];
  }

  // JD SEARCH → keep recruiter exact JD skills
  else if (searchMode === "jd") {
    roleSkills = [];
  }

  // KEYWORD SEARCH → broader expansion allowed
  else {
    roleSkills = [
      ...(roleConfig.skills || []),
      ...(roleConfig.mandatorySkills || [])
    ];
  }

  finalSkillsExpanded.push(...roleSkills);
}
}

    // remove duplicates
finalSkillsExpanded = [

  ...new Set(

    finalSkillsExpanded
      .filter(
        s =>
          s &&
          s !== "null" &&
          s !== "undefined"
      )

      .map(s =>
        normalizeSkillAlias(
          s.toLowerCase().trim()
        )
      )

  ),

];

const requiredSkills = finalSkillsExpanded.filter(
  s => s && s !== "null" && s !== "undefined"
);

    const finalExp =
  jdParsed.experience ||
  (isSearchTextMode
    ? parsed.experience || expYear
    : expYear);

const finalSalary =
  jdParsed.salary || salary;

const finalEmploymentType =
  jdParsed.employmentType ||
  employmentType;

const finalNoticePeriod =
  jdParsed.noticePeriod ||
  noticePeriod;

const finalEducation =
  jdParsed.education ||
  education;


// ✅ NOW DEBUG LOGS

console.log("========== EXTRA FILTER DEBUG ==========");

console.log(
  "FINAL SALARY:",
  finalSalary
);

console.log(
  "FINAL EMPLOYMENT TYPE:",
  finalEmploymentType
);

console.log(
  "FINAL NOTICE PERIOD:",
  finalNoticePeriod
);

console.log(
  "FINAL EDUCATION:",
  finalEducation
);



    // ✅ FIRST parse

let combinedSearch = "";

if (searchMode === "jd") {
  combinedSearch = jdText;
}
else if (searchMode === "smart") {
  combinedSearch = searchText;
}
else {
  combinedSearch = `
    ${keyword}
    ${skillsArray.join(" ")}
    ${location}
    ${expYear} years
  `;
}

let queryEmbedding = null;

if (searchMode === "smart" || searchMode === "jd") {
  queryEmbedding = await generateEmbedding(combinedSearch);
}

let candidates = [];

if (queryEmbedding && queryEmbedding.length) {

  candidates =
    await vectorCandidateSearch(queryEmbedding);

} else {

  console.log(
    "Embedding failed, fallback SQL search running..."
  );

  candidates =
    await fallbackCandidateSearch();
}

    let results = [];
    let shortlistedCount = 0;
    let scoredCandidates = [];
    let rejectedCandidates = [];
    let suggestedCandidates = []; 

    const threshold = getDynamicThreshold(
      keyword,
      finalSkillsExpanded,
      finalExp,
    );
    const totalCandidates = candidates.length;

    // =========================================================
    // 🔥 PLAN + CREDITS CHECK
    // =========================================================

    const companyId = req.user?.com_id;

    /* ===============================
   FETCH SETTINGS
================================ */

    const recruiterId = req.user?.recruit_id || null;

    let ATS_THRESHOLD = 30;
    let AI_THRESHOLD = 0.15;
    let availableSlots = 0;
    let shortlistUsed = 0;
    let autoShortlistUsed = 0;

    if (recruiterId) {
      const [[settings]] = await DB.execute(
        `SELECT ats_score_threshold, ai_score_threshold
     FROM recruiter_settings
     WHERE recruiter_id = ?`,
        [recruiterId],
      );

      ATS_THRESHOLD = Number(settings?.ats_score_threshold ?? 30);
      AI_THRESHOLD = Number(settings?.ai_score_threshold ?? 0.15);
    }

    if (!companyId) {
      return res.status(400).json({ message: "Company ID missing" });
    }

    // get active plan
    const [planRows] = await DB.execute(
      `
  SELECT cp.*, p.*
  FROM company_plans cp
  JOIN plans p ON p.plan_id = cp.plan_id
  WHERE cp.com_id = ?
  ORDER BY cp.id DESC
  LIMIT 1
`,
      [companyId],
    );

    // ✅ DEFINE FIRST
    const activePlan = planRows[0] || null;

    // ✅ THEN USE
    const planType = activePlan?.plan_type || "launch";
    const aiType = activePlan?.ai_match_type || "basic";

    let AI_CONFIDENCE_THRESHOLD = 0.08;

    if (planType === "launch") AI_CONFIDENCE_THRESHOLD = 0.1;
    if (planType === "scale") AI_CONFIDENCE_THRESHOLD = 0.07;
    if (planType === "dominate") AI_CONFIDENCE_THRESHOLD = 0.05;
    if (planType === "dominate_plus") AI_CONFIDENCE_THRESHOLD = 0.03;

    // 🔥 Combine recruiter + plan intelligence
    let finalAIThreshold = Math.min(AI_THRESHOLD, 0.08);

    // plan-based control
    if (planType === "launch") finalAIThreshold = Math.max(AI_THRESHOLD, 0.1);
    else if (planType === "scale")
      finalAIThreshold = Math.max(AI_THRESHOLD, 0.07);
    else if (planType === "dominate")
      finalAIThreshold = Math.max(AI_THRESHOLD, 0.04);

    let isPlanActive = false;

    if (activePlan?.end_date) {
      isPlanActive = new Date(activePlan.end_date) >= new Date();
    }
    const hasActivePlan = isPlanActive;

    // get credits
    const [creditRows] = await DB.execute(
      `SELECT credit_balance FROM company_credits WHERE com_id = ?`,
      [companyId],
    );

    if (recruiterId && companyId) {
      const [[usage]] = await DB.execute(
        `SELECT shortlist_used, auto_shortlist_used
     FROM recruiter_plan_usage
     WHERE recruit_id = ? AND com_id = ?
     ORDER BY id DESC
     LIMIT 1`,
        [recruiterId, companyId],
      );

      shortlistUsed = usage?.shortlist_used || 0;
      autoShortlistUsed = usage?.auto_shortlist_used || 0;
    }

    let credits = creditRows[0]?.credit_balance || 0;

    let maxResults = 50;

    if (planType === "launch") maxResults = 20;
    else if (planType === "scale") maxResults = 50;
    else if (planType === "dominate") maxResults = 100;
    else if (planType === "dominate_plus") maxResults = 200;
    const verificationFilter = req.query.verification_status;


    let suggestedCount = 0;
   


    for (const user of candidates) {

      let rejectionReason = "";

      // 🔥 STEP 1: candidate skills (FIRST)
      const candidateSkills = (user.allSkills || "")
        .toLowerCase()
        .replace(/null/g, "")
        .replace(/undefined/g, "");

      // 🔥 STEP 2: normalize function
        const normalize = (s) =>
      s.toLowerCase().replace(/[^a-z0-9]/g, "");

      // 🔥 STEP 3: candidate skill list
      const candidateSkillList = candidateSkills
      .split(",")
      .map((s) =>
        normalizeSkillAlias(
          s.toLowerCase().trim()
        )
      )
      .filter(Boolean);

        const resumeText = (user.resume_text || "").toLowerCase();

        const duplicateResume =
          await isDuplicateResume(
            user.resume_text || "",
            user.user_id
          );

        user.duplicateResume =duplicateResume;



let searchWords = finalSkillsExpanded.length
  ? finalSkillsExpanded
  : extractWords(combinedSearch);

if (!searchWords.length) {
  searchWords.push(combinedSearch.toLowerCase());
}

const uniqueWords = [...new Set(searchWords)];

let matchedSkills = [];
let missingSkills = [];
let resumeMatchedSkills = [];
let highlightSkills = [];
let allMatchedSkills = [];

const recruiterRequestedSkills =
(
  searchMode === "smart"
    ? parsed?.mandatorySkills || []
    : searchMode === "jd"
    ? jdParsed?.skills || []
    : skillsArray || []
)
.map(s => normalizeSkillAlias(
  s.toLowerCase().trim()
));


const normalizeSkill = (s) =>
  normalizeSkillAlias(
    s.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim()
  );

uniqueWords.forEach((word) => {
  const normalizedWord = normalizeSkill(word);

  const skillMatched =
    candidateSkillList.some(cs => {
      const candidateSkill =
        normalizeSkillAlias(
          cs.toLowerCase()
            .replace(/[^a-z0-9 ]/g, "")
            .trim()
        );

      return (
        candidateSkill === normalizedWord ||
        (
          normalizedWord.length >= 4 &&
          candidateSkill.includes(normalizedWord)
        )
      );
    });

  const normalizedResume =
    normalizeSkillAlias(
      resumeText
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, " ")
    );

  const resumeMatched =
    normalizedResume.includes(normalizedWord) ||

    (
      normalizedWord === "rest api" &&
      /rest|rest api|web services|microservices/i.test(resumeText)
    ) ||

    (
      normalizedWord === "api integration" &&
      /api|apis|third.?party api|integration/i.test(resumeText)
    ) ||

    (
      normalizedWord === "responsive" &&
      /html|css|bootstrap|frontend/i.test(resumeText)
    ) ||

    (
      normalizedWord === "cross browser" &&
      /html|css|bootstrap|frontend/i.test(resumeText)
    ) ||

    (
      normalizedWord === "frontend" &&
      /html|css|javascript|bootstrap|angular|react|vue/i.test(resumeText)
    ) ||

    (
      normalizedWord === "rxjs" &&
      /rxjs|observables|reactive programming/i.test(resumeText)
    ) ||

    (
      normalizedWord === "agile" &&
      /agile|scrum|sprint|kanban/i.test(resumeText)
    ) ||

    (
      normalizedWord === "mysql" &&
      /mysql|sql|database/i.test(resumeText)
    );

  if (skillMatched) {
    if (recruiterRequestedSkills.includes(normalizedWord)) {
      matchedSkills.push(normalizedWord);
    }
  }
  else if (resumeMatched) {
    if (recruiterRequestedSkills.includes(normalizedWord)) {
      resumeMatchedSkills.push(normalizedWord);
    }
  }
  else {
    if (recruiterRequestedSkills.includes(normalizedWord)) {
      missingSkills.push(normalizedWord);
    }
  }
});

allMatchedSkills = [
  ...new Set([
    ...matchedSkills.map(normalizeSkill),
    ...resumeMatchedSkills.map(normalizeSkill)
  ])
];

const enrichedCandidateSkills = [
  ...new Set([
    ...candidateSkillList,
    ...allMatchedSkills
  ])
];

const skillScore = calculateSkillScore(
  enrichedCandidateSkills,
  requiredSkills || [],
  user
);
        

const candidateRoleEvidence = `
  ${user.user_position || ""}
  ${user.resume_text || ""}
  ${user.allSkills || ""}
`.toLowerCase();


      const hasTechnicalEvidenceForFullStack =
        candidateSkillList.some(skill =>
          ["node", "express", "typescript", "angular", "react", "api"].some(req =>
            skill.includes(req)
          )
        ) ||
        (user.resume_text || "").toLowerCase().includes("node") ||
        (user.resume_text || "").toLowerCase().includes("express") ||
        (user.resume_text || "").toLowerCase().includes("typescript");


        let missingMandatoryFullStack = [];

if (searchCategory === "fullstack") {

  const mandatoryFullStackSkills = [
    "node",
    "express",
    "typescript"
  ];

  const matchedMandatoryFullStack =
    mandatoryFullStackSkills.filter(skill =>
      candidateSkillList.some(cs => cs.includes(skill)) ||
      (user.resume_text || "").toLowerCase().includes(skill)
    );

  missingMandatoryFullStack =
    mandatoryFullStackSkills.filter(skill =>
      !matchedMandatoryFullStack.includes(skill)
    );
}
      console.log(
        "RAW FINAL SKILLS:",
        finalSkillsExpanded
      );

      console.log(
        "REQUIRED SKILLS:",
        requiredSkills
      );

      console.log(
        "CANDIDATE SKILLS:",
        candidateSkillList
      );

        
   const matchedMandatoryCount = (mandatorySkills || []).filter(skill => {
        const normalizedSkill = normalizeSkill(skill);


return (
  enrichedCandidateSkills.some(cs =>
    normalizeSkill(cs) === normalizedSkill ||
    normalizeSkill(cs).includes(normalizedSkill)
  ) ||
  resumeText.includes(normalizedSkill)
);
      }).length;
      console.log(
        "MATCHED MANDATORY COUNT:",
        matchedMandatoryCount
      );
       let hasMandatorySkills = false;

if (searchMode === "jd") {
  hasMandatorySkills =
    matchedMandatoryCount >= Math.ceil((mandatorySkills.length || 1) * 0.6);
}
else if (searchMode === "smart") {
  hasMandatorySkills =
  matchedMandatoryCount >=
  Math.ceil(mandatorySkills.length * 0.6);
}
else {
  hasMandatorySkills =
    matchedMandatoryCount >= Math.max(1, mandatorySkills.length);
}

      // 🔥 STEP 4: required skills normalized
      const normalizedSkills = finalSkillsExpanded.map((s) => normalize(s));

    


      if (
        (jdRoleText.includes("full stack") ||
        jdRoleText.includes("fullstack")) &&
        missingMandatoryFullStack.length >= 2
      ) {
        rejectedCandidates.push({
          ...user,
          finalScore: 0,
          reason: "Missing mandatory full stack skills",
          rejectionReason:
            `Missing: ${missingMandatoryFullStack.join(", ")}`
        });

        continue;
      }



    const isWeakProfile = user.user_exp_y === 0 && candidateSkillList.length > 12;

      const text =
        `${user.user_position} ${candidateSkills} ${user.resume_text}`.toLowerCase();

      const keywordWordsRaw = extractWords(keyword);

      const keywordWords = keywordWordsRaw.length
        ? keywordWordsRaw
        : keyword.toLowerCase().split(/\s+/);

      const roleCategory = getRoleCategory(user.user_position);

const keywordMatch =
  keyword &&
  (
    keywordWords.some((k) => text.includes(k)) ||
    (roleCategory && searchCategory && roleCategory === searchCategory)
  );

      // =========================================================
      // 🔴 STRICT FILTER (ONLY FOR KEYWORD MODE)
      // =========================================================

         const passiveScore = calculatePassiveScore(user);
      /* SCORING */

      const aiScore = user.aiSimilarity || 0;
      const expScore = user.user_exp_y >= finalExp ? 1 : 0.5;

let roleMatch =
  getRoleRelationshipScore(
    jdRoleText,
    user.user_position
  );

  if (
  jdRoleText.includes("frontend") &&
  /full stack|fullstack/i.test(user.user_position)
) {
  roleMatch = {
    score: 75,
    type: "adjacent",
    explanation: "Full Stack candidate with frontend capability"
  };
}

let roleScore = roleMatch.score;



const strictRoleMismatch =
  jdRoleText
    ? isStrictRoleMismatch(
        user.user_position,
        jdRoleText
      )
    : false;

cleanupAIEvidenceCache();

const cacheKey =
  getAIEvidenceCacheKey(
    jdRoleText,
    user
  );

let aiEvidence;

if (aiEvidenceCache.has(cacheKey)) {
  aiEvidence =
    aiEvidenceCache.get(cacheKey);
} else {
  aiEvidence =
    await getAISkillEvidenceScore(
      jdRoleText,
      user
    );

  aiEvidenceCache.set(
    cacheKey,
    aiEvidence
  );
}

const hasFrontendEvidence =
  aiEvidence?.hasEvidence || false;

const aiEvidenceScore =
  aiEvidence?.score || 0;
    


// AI fallback ONLY if ontology weak
if (
    !strictRoleMismatch &&
  roleMatch.type === "fallback"
) {
  const aiRoleMatch =
    await getAIRoleRelationshipScore(
      jdRoleText,
      user.user_position
    );

  roleScore = aiRoleMatch.score;
  roleMatch = aiRoleMatch;
}

console.log("CANDIDATE ROLE:", user.user_position);
console.log("ROLE SCORE:", roleScore);

if (
  jdRoleText &&
  /html|css|frontend|web developer/i.test(jdRoleText.toLowerCase()) &&
  hasFrontendEvidence &&
  !/designer|ui|ux/i.test(user.user_position || "")
) {
  roleScore = Math.max(roleScore, 75);
}

      const roleText = (user.user_position || "").toLowerCase();
      const searchTextRole = (jdRoleText || "").toLowerCase();
      const normalizeRole = (r = "") =>
        r.toLowerCase()
        .replace(/[^a-z0-9]/g, "")
        .replace("uxui", "uiux");

      const normalizedUserRole = normalizeRole(roleText);
      const normalizedSearchRole = normalizeRole(searchTextRole);

      const isExactRoleMatch =
        normalizedUserRole.includes(normalizedSearchRole) ||
        normalizedSearchRole.includes(normalizedUserRole);
      const isRelatedRoleMatch = roleCategory && searchCategory && roleCategory === searchCategory;
      const currentRoleMismatch = strictRoleMismatch && !isExactRoleMatch && !isRelatedRoleMatch;
      let experienceScore = 0;

    if (!finalExp) {
      experienceScore = 100;
    } else if (user.user_exp_y >= finalExp) {
      experienceScore = 100;
    } else {
      experienceScore = Math.max(
        0,
        Math.round((user.user_exp_y / finalExp) * 100)
      );
    }

        



let profileType = "AVERAGE";

        if (user.user_exp_y === 0) {
          profileType = "FRESHER";
        }
        else if (
          user.user_exp_y >= 5 &&
          (
            skillScore >= 50 ||
            aiScore >= 0.40
          )
        ) {
          profileType = "STRONG";
        }
        else if (
          skillScore < 40 &&
          roleScore < 40
        ) {
          profileType = "WEAK";
        }



let finalScore =
  skillScore * 0.40 +
  roleScore * 0.15 +
  aiScore * 100 * 0.10 +
  aiEvidenceScore * 0.10 +
  experienceScore * 0.15 +
  passiveScore * 0.10;

if (strictRoleMismatch) {

  const hasStrongTransferableEvidence =
    hasFrontendEvidence ||
    skillScore >= 60 ||
    allMatchedSkills.length >= 3;

  if (!hasStrongTransferableEvidence) {
    finalScore -= 60;
    finalScore = Math.min(finalScore, 20);
  } else {
    // softer penalty
    finalScore -= 10;
  }
}

if (strictRoleMismatch) {
  finalScore = Math.min(finalScore, 10);
}

  const isDeveloperSearch =
  jdRoleText.includes("developer") ||
  jdRoleText.includes("engineer");


if (currentRoleMismatch) {
  if (!hasFrontendEvidence) {
    finalScore = Math.min(finalScore, 15);
  } else {
    finalScore = Math.min(finalScore, 25);
  }
}




  if (isNaN(finalScore)) {
  finalScore = 0;
}

  // 🔴 SALARY

if (finalSalary && user.expSalary) {

  const candidateSalary =
    Number(
      String(user.expSalary)
        .replace(/[^\d]/g, "")
    );

  const searchSalary =
    Number(
      String(finalSalary)
        .replace(/[^\d]/g, "")
    );

  if (
    candidateSalary &&
    searchSalary &&
    candidateSalary > searchSalary
  ) {
    finalScore -= 15;
  }
}


// 🔴 EMPLOYMENT TYPE

if (
  finalEmploymentType &&
  user.jobType
) {

  const candidateJobType =
    user.jobType.toLowerCase();

  const searchJobType =
    finalEmploymentType.toLowerCase();

  if (
    !candidateJobType.includes(searchJobType)
  ) {
    finalScore -= 10;
  }
}


// 🔴 NOTICE PERIOD

if (
  finalNoticePeriod &&
  user.notice_period
) {

  const candidateNotice =
    String(user.notice_period).toLowerCase();

  if (
    finalNoticePeriod
      .toLowerCase()
      .includes("immediate")
  ) {

    if (
      !candidateNotice.includes("immediate") &&
      !candidateNotice.includes("15") &&
      !candidateNotice.includes("30")
    ) {
      finalScore -= 10;
    }
  }
}


// 🔴 EDUCATION

if (
  finalEducation &&
  user.resume_text
) {

  const resumeText =
    user.resume_text.toLowerCase();

  const searchEducation =
    finalEducation.toLowerCase();

  if (
    !resumeText.includes(searchEducation)
  ) {
    finalScore -= 5;
  }
}



// ✅ Experience boost
if (user.user_exp_y >= 5 && skillScore > 50) {
  finalScore += 10;
}

// 🔴 EXPERIENCE PENALTY

if (user.user_exp_y < finalExp) {

  const diff =
    finalExp - user.user_exp_y;

  const penalty = diff * 5;

  finalScore -= penalty;

  console.log(
    "EXPERIENCE PENALTY:",
    penalty
  );
}

// ✅ AI boost
if (aiScore >= 0.80) {
  finalScore += 20;
} else if (aiScore >= 0.60) {
  finalScore += 12;
} else if (aiScore >= 0.40) {
  finalScore += 6;
}

const wantsProjectExperience =
  /project|projects|real project|live project|production/i.test(searchText);

if (wantsProjectExperience) {
  if (hasProjectEvidence(user.resume_text || "")) {
    finalScore += 20;
  } else {
    finalScore -= 20;
  }
}


let rejectionReasonFinal = "";

const trustScore =
  Number(user.trust_score || 50);

const fakeScore =
  Math.max(0, 100 - trustScore);

let flags = [];

try {
  flags = user.risk_flags
    ? JSON.parse(user.risk_flags)
    : [];
} catch {
  flags = [];
}

let ai_Explanation = "";

const verificationScore = Number(user.trust_score || 50);

const verificationStatus = user.verification_status || "needs_screening";

const candidateIntelligence =
  generateCandidateIntelligence({
    user,
    finalScore,
    skillScore,
    roleScore,
    fakeScore,
    verificationScore,
    matchedSkills: allMatchedSkills,
    missingSkills,
    finalSalary,
    finalNoticePeriod,
    aiEvidenceScore,
    roleRelationship:
    roleMatch.relation || roleMatch.type
});

const verificationBadge =
  verificationStatus === "verified"
    ? "✔ Verified"
    : verificationStatus === "review_required"
    ? "⚡ Review Required"
    : verificationStatus === "high_risk"
    ? "🔥 High Risk"
    : "⚠ Needs Screening";



      // 🔴 Penalize fake skill profiles
      if (user.user_exp_y === 0 && skillScore > 60) {
        finalScore -= 25;
      }

      // 🔴 Penalize weak profiles (too many skills, no experience)
      if (isWeakProfile) {
        finalScore -= 20;
      }
 



      if (!isSearchTextMode) {

        // 🔴 SKILL
      

      if (!hasMandatorySkills) {
        // ❌ don't reject immediately
        // just reduce score
        finalScore -= 20;
      }

      const hasFrontend = candidateSkillList.some(s =>
        ["angular", "react", "vue"].includes(s)
      );

      const hasBackend = candidateSkillList.some(s =>
        s.includes("node") ||
        s.includes("java") ||
        s.includes("python") ||
        s.includes("express") ||
        s.includes("api")
      );

    
       // 🔴 LOCATION

        if (location) {

          const searchLocation = normalizeLocation(location);

          const candidateLocations = [
            user.cur_location,
            user.user_pre_locations
          ]
            .filter(Boolean)
            .map(loc => normalizeLocation(loc));

          const searchLocations = searchLocation
            .split(/\sor\s|,|\//i)
            .map(loc => normalizeLocation(loc.trim()));

          const isLocationMatch =
            candidateLocations.some(candidateLoc =>
              searchLocations.some(searchLoc =>
                candidateLoc === searchLoc ||
                candidateLoc.includes(searchLoc) ||
                searchLoc.includes(candidateLoc)
              )
            );

          if (!isLocationMatch) {
            rejectedCandidates.push({
              ...user,
              finalScore,
              rejectionReason: "Location mismatch"
            });

            continue;
          }
        }

        // 🔴 EXPERIENCE
        if (finalExp && user.user_exp_y) {
          if (user.user_exp_y < finalExp) {
            

           rejectedCandidates.push({
          ...user,

          finalScore,
          verification_status: user.verification_status || "unverified",
          verificationBadge:
          verificationStatus === "verified"
            ? "✔ Verified"
            : verificationStatus === "semi_verified"
            ? "⚡ Semi Verified"
            : verificationStatus === "high_risk"
            ? "🔥 High Risk"
            : "⚠ Needs Screening",

          needsVerification: fakeScore > 50,

          riskLevel:
            fakeScore > 50 ? "HIGH" :
            fakeScore > 30 ? "MEDIUM" : "LOW",

          profileType,
          fakeScore,
          riskFlags: flags,

          matchLevel: getMatchLevel(finalScore),

          matchedSkills,
          missingSkills,
          resumeMatchedSkills,
          highlightSkills: [],

          ai_Explanation: hasActivePlan
            ? ai_Explanation
            : "🔒 Upgrade to unlock AI insights",

          passiveScore,

          rejectionReason,

          reason: "Role mismatch"
        });

            continue;
          }
        }

        // 🔴 KEYWORD
       if (keyword && !keywordMatch && roleScore < 50) {

          finalScore -= 10;

        }

      }

      

      if (fakeScore > 50) {
        finalScore -= 30;
      } else if (fakeScore > 30) {
        finalScore -= 15;
      }

      // ✅ ADD THIS HERE
      if (flags.includes("Keyword stuffing detected")) {
        finalScore -= 15;
      }

      // ✅ ADD THIS LINE HERE
      finalScore = Math.max(finalScore, 0);   // 🔥 prevent negative
      finalScore = Math.min(finalScore, 100); // optional upper cap

      // =========================================================
      // 🟢 SEARCH WORDS (AFTER FILTER)
      // =========================================================


 



      let aiMatch = user.aiSimilarity >= finalAIThreshold;

      // =========================================================
      // 🔥 PLAN LIMIT / CREDIT LOGIC
      // =========================================================

      if (aiMatch) {
        if (isPlanActive) {
          if (
            activePlan.ai_match_limit !== -1 &&
            activePlan.ai_match_used >= activePlan.ai_match_limit
          ) {
            if (credits > 0) {
              // use credit
            } else {
              user.aiBlocked = true; // ✅ FIX
            }
          }
        } else {
          if (credits > 0) {
            // use credit
          } else {
            user.aiBlocked = true; // ✅ FIX
          }
        }
      }

      if (!searchWords.length) {
        searchWords.push(combinedSearch.toLowerCase());
      }

      //console.log("SEARCH WORDS:", searchWords);
      //console.log("CANDIDATE SKILLS:", candidateSkills);


const hasStrongSkillEvidence =
  allMatchedSkills.length >= 2 ||
  skillScore >= 50 ||
  aiScore >= 0.35;

if (isNaN(finalScore)) {
  finalScore = 0;
}


const candidateExplanation = generateCandidateExplanation({
  user,
  matchedSkills: allMatchedSkills,
  missingSkills,
  finalScore,
  roleScore,
  skillScore,
  fakeScore,
  verificationScore,
  strictRoleMismatch,
  requiredExp: finalExp
});


       highlightSkills = [
        ...new Set([...matchedSkills, ...resumeMatchedSkills]),
      ];


   if (
      roleScore < 40 &&
      !hasStrongSkillEvidence &&
      !hasFrontendEvidence
    ) { finalScore -= 15;}

     if (skillScore >= 80 && roleScore >= 80) {
        finalScore += 3;
      }

      // boosts
    if (keywordMatch && skillScore > 50) finalScore += 5;

    if (candidateSkillList.length > 15 && user.user_exp_y < 3) {
      finalScore -= 10;
    }

    if (roleScore > 80) finalScore += 2;

   if (user.user_exp_y >= (finalExp || 0)) {
      finalScore += 2;
    }

  if (
    requiredSkills.length > 0 &&
    matchedSkills.length >= requiredSkills.length
  ) {
    finalScore += 2;
  }
      

    if (planType === "dominate") finalScore += 3;
    if (planType === "dominate_plus") finalScore += 5;


    // 🔒 ALWAYS CAP SCORE
    finalScore = Math.min(finalScore, 90);
    finalScore = Math.max(finalScore, 0);
    finalScore = Math.round(finalScore);



   let matchLevel = "REJECT";

if (finalScore >= 80 && roleScore >= 70) {
  matchLevel = "TOP MATCH";
}
else if (finalScore >= 60) {
  matchLevel = "GOOD MATCH";
}
else if (finalScore >= 40) {
  matchLevel = "AVERAGE MATCH";
}
else {
  matchLevel = "REJECT";
}






// =========================================================
// 🔥 SMART ATS SHORTLIST LOGIC
// =========================================================

const autoShortlist =
  !strictRoleMismatch &&
  finalScore >= 45 &&
  (
    roleScore >= 35 ||
    skillScore >= 50 ||
    aiScore >= 0.25 ||
    hasFrontendEvidence
  ) &&
  fakeScore <= 55 &&
  verificationScore >= 50 &&
  (
    hasMandatorySkills ||
    allMatchedSkills.length >= 1
  );

const isATSMatch = autoShortlist;

rejectionReason = generateRejectionAI({
   user,
  roleScore,
  skillScore,
  missingSkills,
  fakeScore,
  matchedSkills,
  resumeMatchedSkills,
  requiredSkills,
  allMatchedSkills,
});

if (
   roleScore < 60 &&
  !hasFrontendEvidence &&
  !hasStrongSkillEvidence &&
  aiScore < 0.35
) {
  rejectionReason = "Role mismatch";
} else if (skillScore < 40) {
  rejectionReason = "Low skill match";
} else if (fakeScore > 50) {
  rejectionReason = "Profile not reliable";
}



// ✅ THEN THIS
const credibility = {
  verificationScore,
  verificationStatus,
  verificationBadge,

  credibilityLabel:
    fakeScore > 70
      ? "Suspicious"
      : fakeScore > 40
      ? "Needs Review"
      : "Trusted",
};



/* ===============================
 AI EXPLANATION (CLEAN VERSION)
================================ */



// 🔥 PRIORITY: Role mismatch (NEVER override)
/* ===============================
 AI EXPLANATION (CLEAN VERSION)
================================ */

// 🔴 REJECT CASE FIRST
if (
  matchLevel === "REJECT" ||
  finalScore < 40 ||
  strictRoleMismatch
) {
  ai_Explanation =
    `Rejected: ${rejectionReason || "Not suitable for this role"}`;
}

// role mismatch case
else if (
  strictRoleMismatch &&
  roleScore < 60 &&
  !hasFrontendEvidence
) {

  const matched =
    matchedSkills.length > 0
      ? matchedSkills.slice(0, 3).join(", ")
      : "some skills";

  ai_Explanation =
    `${user.user_position} has transferable skills (${matched}) but role mismatch`;
}
 else {

  // ✅ Only run AI if role is valid

 if (aiType === "advanced") {

  ai_Explanation =
    candidateExplanation.whyMatched?.length
      ? candidateExplanation.whyMatched.join(" | ")
      : `${user.user_position} matches required profile`;

} else if (aiType === "regular") {

    const matched =
      matchedSkills.length > 0
        ? matchedSkills.slice(0, 3).join(", ")
        : "relevant skills";

    ai_Explanation = `${user.user_position} with ${user.user_exp_y}+ years experience matches ${matched}. Strong enterprise project background.`;

  } else {

    const requiredSkills =
      (parsed?.skills || []).length > 0
        ? parsed.skills.slice(0, 3).join(", ")
        : "relevant skills";

    const matched =
      matchedSkills.length > 0
        ? matchedSkills.slice(0, 3).join(", ")
        : "some skills";

    const missing =
      missingSkills.length > 0
        ? `. Missing ${missingSkills.slice(0, 2).join(", ")}`
        : "";

    ai_Explanation = isSearchTextMode
      ? `${parsed?.role || user.user_position} needs ${requiredSkills}. Candidate has ${user.user_exp_y || 0} yrs, matches ${matched}${missing}`
      : `${user.user_position} (${user.user_exp_y || 0} yrs) matches ${matched}${missing}`;
  }
}

    const candidateData = {
  ...user,
  finalScore,
  candidateIntelligence,
  credibilityScore: 100 - fakeScore,
  credibilityLabel:
    fakeScore > 70
      ? "Suspicious"
      : fakeScore > 40
      ? "Needs Review"
      : "Trusted",
  verified_by: user.verified_by || null,
  verified_at: user.verified_at || null,
  verification_notes: user.verification_notes || null,
  verificationScore,
  verificationStatus,
  verificationBadge,
  needsVerification: fakeScore > 50,
  riskLevel:
    fakeScore > 50
      ? "HIGH"
      : fakeScore > 30
      ? "MEDIUM"
      : "LOW",

  profileType,
  fakeScore,
  riskFlags: flags,
  matchLevel,
  matchedSkills,
  missingSkills,
  resumeMatchedSkills,
  highlightSkills,
  candidateExplanation,
  ai_Explanation:
    hasActivePlan
      ? ai_Explanation
      : "🔒 Upgrade to unlock AI insights",

  passiveScore,
  rejectionReason,
  roleRelationship: roleMatch.relation || roleMatch.type,
  roleExplanation: roleMatch.explanation || "",
  skillConfidence:
  generateSkillConfidenceMap(
    allMatchedSkills,
    user.resume_text || "",
    user.user_exp_y || 0
  ),
  transferability:
  getTransferability(
    roleMatch,
    skillScore
  ),
  salaryFit:
  getSalaryFit(
    finalSalary,
    user.expSalary
  ),
};



if (
  skillScore < 40 &&
  allMatchedSkills.length < 2
) {
  rejectionReason = "Low skill match";
} else if (fakeScore > 50) {
  rejectionReason = "Profile not reliable";
}


     const aiConfidence = queryEmbedding ? (user.aiSimilarity || 0): 1;

      const confidenceScore = aiConfidence * 0.6 + (finalScore / 100) * 0.4;

      // ✅ Recruiter-based conditions
    const isAIMatch = queryEmbedding ? aiConfidence >= AI_THRESHOLD: finalScore >= 50;

      const recencyScore = Math.min(passiveScore, 100);

      // ✅ FINAL AUTO SHORTLIST CONDITION
  if (
  isATSMatch &&
  (
    isAIMatch ||
    finalScore >= 45
  )
) {
  shortlistedCount++;
  scoredCandidates.push({
    user,
    finalScore,
    aiScore,
    expScore,
    matchedSkills,
    missingSkills,
    aiConfidence,
    confidenceScore,
  });

}else if (
  finalScore >= 50 &&
  !strictRoleMismatch &&
  missingMandatoryFullStack.length < 2 &&
  (
    aiScore > 0.30 ||
    allMatchedSkills.length >= 2
  )
) {
  
  const whySuggested = getWhySuggested({
    user,
    matchedSkills,
    missingSkills,
    roleScore,
    skillScore,
    finalScore
  });





  suggestedCandidates.push({
    ...user,
    finalScore,
    matchedSkills,
    missingSkills,
    candidateIntelligence,
    passiveScore,
    // ✅ ADD THIS (core fix)
    credibilityScore: 100 - fakeScore,
    credibilityLabel:
      fakeScore > 70
        ? "Suspicious"
        : fakeScore > 40
        ? "Needs Review"
        : "Trusted",
    verified_by: user.verified_by || null,
    verified_at: user.verified_at || null,
    verification_notes: user.verification_notes || null,
    verificationScore,
    candidateExplanation,
    verificationStatus,
    verificationBadge:
      verificationStatus === "verified"
        ? "✔ Verified"
        : verificationStatus === "semi_verified"
        ? "⚡ Semi Verified"
        : verificationStatus === "high_risk"
        ? "🔥 High Risk"
        : "⚠ Needs Screening",

    // 🔥 extra useful
    needsVerification: fakeScore > 50,
    riskLevel:
      fakeScore > 50 ? "HIGH" :
      fakeScore > 30 ? "MEDIUM" : "LOW",
    profileType,
    fakeScore,
    riskFlags: flags,
    matchPercentage: Math.round(finalScore),
    suggestionType: getSuggestionType(skillScore, roleScore, finalScore),
    suggestion: generateSuggestionMessage({
      user,
      matchedSkills,
      missingSkills,
      finalScore,
      roleScore,
      skillScore,
    }),

    // 🔥 NEW FIELD
    whySuggested,
    rejectionReason: rejectionReason,
    canBeShortlisted: finalScore >= ATS_THRESHOLD - 10,
  });


} else {
  

  rejectedCandidates.push({
    ...user,
    reason: "Low score / not shortlisted",
    credibilityScore: 100 - fakeScore,
    candidateExplanation,
    candidateIntelligence,
    credibilityLabel:
      fakeScore > 70
        ? "Suspicious"
        : fakeScore > 40
        ? "Needs Review"
        : "Trusted",
        verified_by: user.verified_by || null,
        verified_at: user.verified_at || null,
        verification_notes: user.verification_notes || null,
        verificationScore,
        verificationBadge:
        verificationStatus === "verified"
          ? "✔ Verified"
          : verificationStatus === "semi_verified"
          ? "⚡ Semi Verified"
          : verificationStatus === "high_risk"
          ? "🔥 High Risk"
          : "⚠ Needs Screening",

        // 🔥 helpful flag
        needsVerification: fakeScore > 50,
        riskLevel:
          fakeScore > 50 ? "HIGH" :
          fakeScore > 30 ? "MEDIUM" : "LOW",
        profileType,
        finalScore,
        fakeScore,
        riskFlags: flags,
        matchLevel: getMatchLevel(finalScore),
        matchedSkills,
        missingSkills,
        resumeMatchedSkills,
        highlightSkills: [],
        ai_Explanation: hasActivePlan ? ai_Explanation : "🔒 Upgrade to unlock AI insights",
        passiveScore,
        rejectionReason: rejectionReason || rejectionReasonFinal,
        
        // 🔒 PLAN BASED ACCESS CONTROL
        email: hasActivePlan ? user.email : "🔒 Locked",
        mobile: hasActivePlan ? user.mobile : "🔒 Locked",
        resume_upload: hasActivePlan ? user.resume_upload : "🔒 Locked",

        // 🔒 FLAGS FOR UI
        isLocked: !hasActivePlan,
        canViewContact: hasActivePlan,
        canViewResume: hasActivePlan,

  });
}

  //     console.log({
  //       name: user.name,
  //       similarity: user.aiSimilarity,
  //       finalAIThreshold,
  //       finalScore,
  //       ATS_THRESHOLD,
  //       candidateSkillList,
  // requiredSkills,
  // matchedMandatoryCount,
  // hasMandatorySkills,
  //  inputSkills: skills,
  // skillsArray,
  // finalSkillsExpanded,
  // requiredSkills
  //     });

console.log("========== FINAL DEBUG ==========");

console.log({

  candidate: user.full_name,
  role: user.user_position,
  skillScore,
  roleScore,
  aiScore,
  fakeScore,
  verificationScore,
  finalScore,
  matchedSkills,
  missingSkills,
  profileType,
  matchLevel

});




user.profileType = profileType;
if (user.verification_status === "rejected") {
  continue; // 🔥 hide rejected candidates
}

if (verificationFilter) {
  if (user.verification_status !== verificationFilter) {
    continue;
  }
}




if (
  !strictRoleMismatch &&
  isATSMatch &&
  (
    isAIMatch ||
    finalScore >= 45
  )
) {
      results.push({
        ...user,
        // ✅ NEW (VERY IMPORTANT)
        credibilityScore: 100 - fakeScore,
        candidateIntelligence,
        credibilityLabel:
          fakeScore > 70
            ? "Suspicious"
            : fakeScore > 40
            ? "Needs Review"
            : "Trusted",
        verified_by: user.verified_by || null,
        verified_at: user.verified_at || null,
        verification_notes: user.verification_notes || null,
        verificationScore,
        verificationStatus,
        verificationBadge:
          verificationStatus === "verified"
            ? "✔ Verified"
            : verificationStatus === "semi_verified"
            ? "⚡ Semi Verified"
            : verificationStatus === "high_risk"
            ? "🔥 High Risk"
            : "⚠ Needs Screening",
        // 🔥 helpful flag
        needsVerification: fakeScore > 50,
        candidateExplanation,
        riskLevel:
          fakeScore > 50 ? "HIGH" :
          fakeScore > 30 ? "MEDIUM" : "LOW",
        profileType,
        credibility,
        finalScore,
        fakeScore,
        riskFlags: flags,
        matchLevel: getMatchLevel(finalScore),
        matchedSkills,
        missingSkills,
        resumeMatchedSkills,
        highlightSkills: [],
        ai_Explanation: hasActivePlan ? ai_Explanation  : "🔒 Upgrade to unlock AI insights",
        passiveScore,
        rejectionReason: null,
        
        // 🔒 PLAN BASED ACCESS CONTROL
        email: hasActivePlan ? user.email : "🔒 Locked",
        mobile: hasActivePlan ? user.mobile : "🔒 Locked",
        resume_upload: hasActivePlan ? user.resume_upload : "🔒 Locked",

        // 🔒 FLAGS FOR UI
        isLocked: !hasActivePlan,
        canViewContact: hasActivePlan,
        canViewResume: hasActivePlan,

      });


    }
  }



    // =========================================
    // 🔥 TOP MATCH ONLY SHORTLIST
    // =========================================

    // 1. Sort candidates
    scoredCandidates.sort((a, b) => b.finalScore - a.finalScore);

    // 2. Top limit (based on plan)
    let TOP_LIMIT = 5;

    if (planType === "scale") TOP_LIMIT = 10;
    if (planType === "dominate") TOP_LIMIT = 20;
    if (planType === "dominate_plus") TOP_LIMIT = 30;

    // 3. Pick top candidates
    const topCandidates = scoredCandidates.slice(0, TOP_LIMIT);

    // 4. Plan + credit calculation

    if (recruiterId && companyId) {
      const [[usage]] = await DB.execute(
        `SELECT shortlist_used, auto_shortlist_used
     FROM recruiter_plan_usage
     WHERE recruit_id = ? AND com_id = ?
     ORDER BY id DESC
     LIMIT 1`,
        [recruiterId, companyId],
      );

      shortlistUsed = usage?.shortlist_used || 0;
      autoShortlistUsed = usage?.auto_shortlist_used || 0;
    }

    // ✅ SAFE CHECK (add this)
    if (activePlan && isPlanActive) {
      if (activePlan.shortlist_limit === -1) {
        availableSlots = topCandidates.length;
      } else {
        availableSlots = Math.max(
          0,
          activePlan.shortlist_limit - (shortlistUsed + autoShortlistUsed || 0),
        );
      }
    }

    let creditSlots = credits;

    const totalAllowed = Math.min(
      topCandidates.length,
      availableSlots + creditSlots,
    );

    // 5. Final shortlist
    const finalShortlist = topCandidates.slice(0, totalAllowed);
   
    const totalScanned = totalCandidates || 0;
const totalSuggested = suggestedCandidates?.length || 0;
const totalShortlisted = results?.length || 0;

const noticeDays = null;
const maxSalary = null;


try {

  await DB.execute(
  `
  INSERT INTO recruiter_searches
  (
    recruiter_id,
    search_text,
    normalized_keyword,
    exp_year,
    notice_days,
    max_salary,
    total_scanned,
    total_shortlisted,
    total_suggested
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `,
  [
    recruiterId,
    searchText || '',
    keyword || '',
    expYear || 0,
    noticeDays,
    maxSalary,
    totalScanned,
    totalShortlisted,
    totalSuggested
  ]
  );

} catch (analyticsError) {

  console.error(
    "Recruiter search analytics failed:",
    analyticsError
  );

}

if (!finalShortlist.length) {

  const matchedCandidates = results.length;

  return res.status(200).json({
    status: 200,
    message: "Search completed",
    result: results,
    suggestedCandidates,
    rejectedCandidates,
    metrics: {
      candidatesFound: totalCandidates,
      matched: matchedCandidates,
      shortlistedAI: results.length,
      suggested: suggestedCandidates.length,
      rejected: rejectedCandidates.length
    },
    upgradeRequired: !hasActivePlan,
  });
}

    // =========================================
    // 🔥 BULK INSERT
    // =========================================

    const values = finalShortlist.map((item) => {
      const userRole = (item.user.user_position || "").toLowerCase();
      const searchRole = isSearchTextMode
        ? parsed.role
        : (combinedSearch || "").toLowerCase();

      const userCategory = getRoleCategory(userRole);

      let roleMatch = "No";

      // ✅ ONTOLOGY MATCH (MAIN)
      if (userCategory && searchCategory && userCategory === searchCategory) {
        roleMatch = "Yes";
      }
      // ✅ FALLBACK (your old logic)
      else if (userRole.includes(searchRole) || searchRole.includes(userRole)) {
        roleMatch = "Yes";
      }

      const reason = {
        roleMatch: roleMatch,

        skillMatch: item.matchedSkills.length > 0 ? "Yes" : "No",

        salaryMatch: item.user.CurrSalary && item.user.expSalary ? "Yes" : "No",

        searchedKeyword: combinedSearch,

        aiSemanticScore: Math.round(item.aiScore * 100),

        noticePeriod: item.user.notice_period || "N/A",

        projectExperience: item.user.user_exp_y >= finalExp ? "Yes" : "No",

        matchedSkills: item.matchedSkills,
        missingSkills: item.missingSkills,
      };

      //console.log("MATCH REASON:", reason);

      return [
        recruiterId,
        item.user.user_id,
        combinedSearch,
        item.finalScore,
        Math.round(item.aiScore * 100),
        Math.round(
          (item.matchedSkills.length / (finalSkills.length || 1)) * 100,
        ),
        100,
        Math.round(item.expScore * 100),
        item.user.skill_details || "",
        item.user.allSkills || "",
        JSON.stringify(reason),
      ];
    });

    if (values.length) {
      await DB.query(
        `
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
  skill_details,     -- ✅ ADD
  allSkills,         -- ✅ ADD
  match_reason
)
VALUES ?
ON DUPLICATE KEY UPDATE
  match_score = VALUES(match_score),
  ai_score = VALUES(ai_score),
  skill_score = VALUES(skill_score),
  title_score = VALUES(title_score),
  experience_score = VALUES(experience_score),
  skill_details = VALUES(skill_details),   -- ✅ ADD
  allSkills = VALUES(allSkills),           -- ✅ ADD
  match_reason = VALUES(match_reason),
  updated_at = NOW()
  `,
        [values],
      );
    }

    // =========================================
    // 🔥 UPDATE PLAN + CREDITS
    // =========================================

    const usedFromPlan = Math.min(availableSlots, finalShortlist.length);
    const usedFromCredits = finalShortlist.length - usedFromPlan;

    if (usedFromPlan > 0 && activePlan) {
      await DB.execute(
        `
    UPDATE recruiter_plan_usage
    SET auto_shortlist_used = auto_shortlist_used + ?
    WHERE recruit_id = ? AND com_id = ?
    ORDER BY id DESC
    LIMIT 1
  `,
        [usedFromPlan, recruiterId, companyId],
      );
    }

    if (usedFromCredits > 0) {
      await DB.execute(
        `
    UPDATE company_credits
    SET credit_balance = credit_balance - ?
    WHERE com_id = ?
  `,
        [usedFromCredits, companyId],
      );
    }



    //results.sort((a, b) => b.finalScore - a.finalScore);
    results.sort((a, b) => {
      // 🔥 VERIFIED FIRST
      if (a.verification_status === "verified" && b.verification_status !== "verified") return -1;
      if (b.verification_status === "verified" && a.verification_status !== "verified") return 1;

      // 🔥 THEN SCORE
      if (b.finalScore === a.finalScore) {
        return (b.aiSimilarity || 0) - (a.aiSimilarity || 0);
      }

      return b.finalScore - a.finalScore;
    });

    if (!activePlan) {
      console.log("No active plan found → using credits only");
    }

const matchedCandidates = results.length;



    res.json({
      status: 200,
      message: hasActivePlan
        ? "Search completed"
        : "Showing limited results. Upgrade to unlock full access",
      upgradeRequired: !hasActivePlan,
      result: results,
      rejectedCandidates,
      suggestedCandidates,
      jdParsed,
       metrics: {
        candidatesFound: totalCandidates,
        matched: matchedCandidates,
        shortlistedAI: results.length,
        suggested: suggestedCandidates.length,
        rejected: rejectedCandidates.length
      },

      plan: {
        name: activePlan?.plan_name || "No Active Plan",
        type: planType,
        ai_type: aiType,
        limit: activePlan?.ai_match_limit || 0,
      },
    });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { SearchCandidate };

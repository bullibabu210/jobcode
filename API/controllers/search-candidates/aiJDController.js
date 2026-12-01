const axios = require("axios");

// ==========================================
// AI EXTRACTION
// ROLE + SKILLS ONLY
// ==========================================

async function extractAIData(jdText = "") {

  try {

const prompt = `
Extract ONLY valid JSON.

NO markdown.
NO explanation.
NO extra text.

Return EXACTLY this format:

{
  "role": "Lead Frontend Platform Engineer",
  "skills": [
    "Angular",
    "TypeScript",
    "RxJS",
    "REST API",
    "AWS"
  ]
}

Job Description:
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
      res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    console.log("RAW AI RESPONSE:", raw);

    const cleaned = raw
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .replace(/\n/g, "")
      .trim();

    const jsonMatch =
      cleaned.match(/\{.*\}/);

    if (!jsonMatch) {

      throw new Error("Invalid JSON");

    }

    return JSON.parse(jsonMatch[0]);

  } catch (err) {

    console.log(
      "AI EXTRACTION ERROR:",
      err.response?.data || err.message
    );

   console.log(
  "AI FAILED → USING NODE FALLBACK"
);

// FALLBACK ROLE DETECTION

let fallbackRole = "";

const roleMatch =
  jdText.match(
    /(Lead|Senior|Junior)?\s*(Frontend|Backend|Angular|React|Full Stack|Platform|UI\/UX)?\s*(Developer|Engineer|Designer)/i
  );

if (roleMatch) {

  fallbackRole =
     roleMatch[0]
    .replace(/\s+/g, " ")
    .trim();

}

// FALLBACK SKILLS

const fallbackSkills = [

  "Angular",
  "React",
  "Next.js",
  "TypeScript",
  "RxJS",
  "REST API",
  "RESTful",
  "MySQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Kubernetes",
  "GraphQL",
  "Git",
  "SQL",
  "Agile",
  "Node.js"

];

const detectedSkills =
  fallbackSkills.filter(skill =>
    jdText.toLowerCase()
      .includes(skill.toLowerCase())
  );

return {

  role: fallbackRole,

  skills: detectedSkills

};

  }

}

// ==========================================
// NODE.JS EXTRACTION
// ==========================================

function extractNodeData(jdText = "") {

  try {

    const lowerJD = jdText.toLowerCase();

    // ======================================
    // EXPERIENCE
    // ======================================


let experience = "";

const expMatch =
  jdText.match(
    /(\d+)\s*[-–to]+\s*(\d+)\s*(years|yrs)/i
  );

if (expMatch) {

  // TAKE MIN EXPERIENCE

  experience = Number(expMatch[1]);

}
else {

  const singleExpMatch =
    jdText.match(
      /(\d+)\+?\s*(years|yrs)/i
    );

  if (singleExpMatch) {

    experience =
      Number(singleExpMatch[1]);

  }

}

    if (expMatch) {
      experience = Number(expMatch[1]);
    }

    // ======================================
    // LOCATION
    // ======================================

    let location = "";

    const locationMatch =
      jdText.match(
        /\b(Hyderabad|Bangalore|Chennai|Pune|Mumbai|Delhi|Noida)\b/i
      );

    if (locationMatch) {
      location = locationMatch[0];
    }

    // ======================================
    // SALARY
    // ======================================

  const salaryRangeMatch =
  jdText.match(
    /(\d+)\s*[-–to]+\s*(\d+)\s*LPA/i
  );

if (salaryRangeMatch) {

  // TAKE MIN SALARY

  salary =
    `${salaryRangeMatch[1]} LPA`;

}
else {

  const singleSalaryMatch =
    jdText.match(
      /(\d+[,\d]*)\s*(LPA|per year|lakhs|lakh)/i
    );

  if (singleSalaryMatch) {

    salary =
      `${singleSalaryMatch[1]} ${singleSalaryMatch[2]}`;

  }

}

    // ======================================
    // EMPLOYMENT TYPE
    // ======================================

    let employmentType = "";

   if (
  lowerJD.includes("full time") ||
  lowerJD.includes("full-time") ||
  lowerJD.includes("permanent role")
) {
  employmentType = "Full Time";
}

    // ======================================
    // NOTICE PERIOD
    // ======================================

    let noticePeriod = "";

    if (lowerJD.includes("immediate")) {
      noticePeriod = "Immediate";
    }
    else if (lowerJD.includes("15 days")) {
      noticePeriod = "15 Days";
    }
    else if (lowerJD.includes("30 days")) {
      noticePeriod = "30 Days";
    }

    // ======================================
    // EDUCATION
    // ======================================

    let education = "";

    if (lowerJD.includes("b.tech")) {
      education = "B.Tech";
    }
    else if (lowerJD.includes("b.e")) {
      education = "B.E";
    }
    else if (lowerJD.includes("mca")) {
      education = "MCA";
    }

    // ======================================
    // SENIORITY
    // ======================================

 let seniority = "";

// CHECK ONLY TOP TITLE AREA
const titleSection =
  jdText
    .split("\n")
    .slice(0, 8)
    .join(" ");

if (/lead/i.test(titleSection)) {
  seniority = "Lead";
}
else if (/senior/i.test(titleSection)) {
  seniority = "Senior";
}
else if (/junior/i.test(titleSection)) {
  seniority = "Junior";
}

    return {

      experience,
      location,
      salary,
      employmentType,
      noticePeriod,
      education,
      seniority

    };

  } catch (err) {

    console.log(
      "NODE EXTRACTION ERROR:",
      err.message
    );

    return {

      experience: "",
      location: "",
      salary: "",
      employmentType: "",
      noticePeriod: "",
      education: "",
      seniority: ""

    };

  }

}

// ==========================================
// MAIN PARSER
// ==========================================

async function parseJobDescription(jdText = "") {

  try {

    // ==============================
    // AI EXTRACTION
    // ==============================

    const aiData =
      await extractAIData(jdText);

    // ==============================
    // NODE EXTRACTION
    // ==============================

    const nodeData =
      extractNodeData(jdText);

    // ===================================
    // FALLBACK ROLE DETECTION
    // ===================================

    if (!aiData.role) {

        const roleMatch =
        jdText.match(
          /(Lead|Senior|Junior)?\s*([A-Za-z]+\s*){0,4}(Developer|Engineer|Designer)/i
        );

      if (roleMatch) {

        aiData.role =
          roleMatch[0].trim();

      }

}

// ===================================
// FALLBACK SKILLS
// ===================================

if (!aiData.skills?.length) {

const fallbackSkills = [

  // FRONTEND

  "Angular",
  "React",
  "Vue",
  "Next.js",
  "Nuxt.js",
  "HTML",
  "HTML5",
  "CSS",
  "CSS3",
  "SCSS",
  "SASS",
  "Bootstrap",
  "Tailwind",
  "Angular Material",
  "Material UI",
  "JavaScript",
  "TypeScript",
  "jQuery",
  "RxJS",

  // BACKEND

  "Node.js",
  "Express.js",
  "NestJS",
  "Java",
  "Spring Boot",
  "Python",
  "Django",
  "Flask",
  "PHP",
  "Laravel",
  "C#",
  ".NET",
  ".NET Core",

  // API

  "REST API",
  "RESTful",
  "GraphQL",
  "Microservices",
  "JWT",
  "OAuth",

  // DATABASES

  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Redis DB",
  "SQL",
  "Oracle",
  "SQLite",
  "Firebase",

  // CLOUD & DEVOPS

  "AWS",
  "Azure",
  "GCP",
  "Docker",
  "Kubernetes",
  "CI/CD",
  "Jenkins",
  "Terraform",
  "Ansible",

  // TOOLS

  "Git",
  "GitHub",
  "GitLab",
  "Bitbucket",
  "Postman",
  "Jira",
  "Linux",

  // MESSAGING / STREAMING

  "Kafka",
  "RabbitMQ",
  "MQTT",

  // TESTING

  "Jasmine",
  "Karma",
  "Cypress",
  "Selenium",
  "Jest",

  // MOBILE

  "Flutter",
  "React Native",
  "Android",
  "iOS",

  // DESIGN / UIUX

  "Figma",
  "Adobe XD",
  "Wireframing",
  "Prototyping",
  "UI/UX",

  // METHODOLOGIES

  "Agile",
  "Scrum",

  // SPECIAL

  "SSR",
  "Server Side Rendering",
  "Google Maps",
  "IoT",
  "WebSockets",
  "Socket.IO"

];

  aiData.skills =
    fallbackSkills.filter(skill =>
      jdText.toLowerCase()
        .includes(skill.toLowerCase())
    );

}

    // ==============================
    // MANDATORY SKILLS
    // ==============================

    let mandatorySkills = [];

    const requiredSection =
      jdText.match(
        /required skills([\s\S]*?)responsibilities/i
      );

    if (requiredSection) {

      mandatorySkills =
        aiData.skills.filter(skill =>
          requiredSection[1]
            .toLowerCase()
            .includes(skill.toLowerCase())
        );

    }

    // ==============================
    // GOOD TO HAVE SKILLS
    // ==============================

    let goodToHaveSkills = [];

    const preferredSection =
      jdText.match(
        /preferred candidate profile([\s\S]*?)employment type/i
      );

    if (preferredSection) {

      goodToHaveSkills =
        aiData.skills.filter(skill =>
          preferredSection[1]
            .toLowerCase()
            .includes(skill.toLowerCase())
        );

    }

    // ==============================
    // FINAL RESPONSE
    // ==============================

    return {

      role: aiData.role || "",

      skills: aiData.skills || [],

      experience: nodeData.experience || "",

      location: nodeData.location || "",

      salary: nodeData.salary || "",

      employmentType:
        nodeData.employmentType || "",

      noticePeriod:
        nodeData.noticePeriod || "",

      education:
        nodeData.education || "",

      seniority:
        nodeData.seniority || "",

      mandatorySkills,

      goodToHaveSkills

    };

  } catch (err) {

    console.log(
      "PARSER ERROR:",
      err.message
    );

    return {
      role: "",
      skills: [],
      experience: "",
      location: "",
      salary: "",
      employmentType: "",
      noticePeriod: "",
      education: "",
      seniority: "",
      mandatorySkills: [],
      goodToHaveSkills: []

    };

  }

}

// ==========================================
// API CONTROLLER
// ==========================================

const parseJD = async (req, res) => {

  try {

    const { jdText } = req.body;

    if (!jdText) {

      return res.status(400).json({
        error: "JD text required"
      });

    }

    const parsed =
      await parseJobDescription(jdText);

    res.json({

      status: 200,

      role: parsed.role || "",

      skills: parsed.skills || [],

      experience: parsed.experience || "",

      location: parsed.location || "",

      salary: parsed.salary || "",

      employmentType:
        parsed.employmentType || "",

      noticePeriod:
        parsed.noticePeriod || "",

      education:
        parsed.education || "",

      seniority:
        parsed.seniority || "",

      mandatorySkills:
        parsed.mandatorySkills || [],

      goodToHaveSkills:
        parsed.goodToHaveSkills || []

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      error: "JD parsing failed"
    });

  }

};

module.exports = { parseJD };
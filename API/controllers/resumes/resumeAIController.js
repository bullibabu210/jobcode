const axios = require("axios");
const { db } = require("../../config/db");


const aiSuggest = async (req, res) => {
  const { section, text, jobRole, experienceLevel } = req.body;

  if (!section || !jobRole) {
    return res.status(400).json({
      success: false,
      message: "section and jobRole are required"
    });
  }

  const allowedSections = [
    "summary",
    "experience",
    "experience_description",
    "project",
    "skills",
    "job_description"
  ];

  if (!allowedSections.includes(section)) {
    return res.status(400).json({
      success: false,
      message: "Invalid section type"
    });
  }

  try {
    const prompts = {
      summary: `
Rewrite the following resume profile summary for a "${jobRole}" role.

Rules:
- 3–4 lines only
- ATS-optimized
- Professional tone
- Avoid first-person

Original Summary:
${text}
      `,

      experience_description: `
Rewrite the following job experience description for a "${jobRole}" role.

Guidelines:
- Convert into strong resume bullet points
- Use action verbs
- Highlight responsibilities and impact
- ATS-friendly keywords
- Suitable for ${experienceLevel || "mid-level"} professionals
- No first-person, no emojis

Original Job Description:
${text}
      `,

      experience: `
Improve these resume experience bullet points for a "${jobRole}" role.
Make them concise and impact-driven.

${text}
      `,

      project: `
Enhance the following project description to be professional and resume-ready.

${text}
      `,

      skills: `
Suggest relevant technical and soft skills for a "${jobRole}" role
based on the following input.

${text}
      `,

      job_description: `
Create a professional, ATS-friendly Job Description for the role of "${jobRole}".

Structure:
- Short role overview
- Key Responsibilities (bullet points)
- Required Skills & Qualifications
- Nice-to-have skills

Context (if any):
${text || "No additional context provided"}
      `
    };

    const aiRes = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert ATS resume and job description writer."
          },
          {
            role: "user",
            content: prompts[section]
          }
        ],
        temperature: 0.4
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const improvedText =
      aiRes.data.choices?.[0]?.message?.content?.trim() || "";

    return res.json({
      success: true,
      improvedText
    });

  } catch (err) {
    console.error("AI Error:", err.response?.data || err.message);
    return res.status(500).json({
      success: false,
      message: "AI suggestion failed"
    });
  }
};


module.exports = { aiSuggest };



// Autocomplete for skills/job titles (DB + optional AI)
const autocomplete = async (req, res) => {
  const { type, query } = req.query; // type: skills/job_titles
  if (!query) return res.json([]);

  const table = type === "skills_list" ? "skills" : "job_titles";
  const column = type === "skills" ? "name" : "title";

  db.query(`SELECT ${column} FROM ${table} WHERE ${column} LIKE ? LIMIT 10`, [`%${query}%`], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    let items = results.map(r => r[column]);

    // Optional AI suggestions if DB results <5
    if (items.length < 5 && query.length > 2) {
      try {
        const aiRes = await axios.post(
          "https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: "You are a resume assistant suggesting skills/job titles." },
              { role: "user", content: type === "skills" ? `Suggest 10 related IT skills to "${query}"` : `Suggest 10 related job titles to "${query}"` }
            ]
          },
          { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
        );

        const aiItems = aiRes.data.choices[0].message.content.split(/,|\n/).map(s => s.trim()).filter(Boolean);
        items = [...new Set([...items, ...aiItems])].slice(0, 10);

      } catch (aiErr) {
        console.error("AI autocomplete error:", aiErr.message);
      }
    }

    res.json(items);
  });
};

// Exporting the functions
module.exports = {
  aiSuggest,
  autocomplete
};

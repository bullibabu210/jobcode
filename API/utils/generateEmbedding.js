const axios = require("axios");

async function generateEmbedding(text = "") {
  if (!text) return [];

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${process.env.GEMINI_API_KEY}`,
      {
        model: "models/text-embedding-004",
        content: { parts: [{ text }] }
      }
    );
console.log('New issues', JSON.stringify(err.response?.data, null, 2));
    return response.data.embedding?.values || [];
  } catch (err) {
    console.error("Embedding Error:", err.message);
    return [];
  }
}

module.exports = generateEmbedding;

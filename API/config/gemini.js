const { GoogleGenAI } = require('@google/genai');

let aiClient;

function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error('GEMINI_API_KEY is missing.');
    }

    if (!aiClient) {
        aiClient = new GoogleGenAI({
            apiKey
        });
    }

    return aiClient;
}

module.exports = getGeminiClient;
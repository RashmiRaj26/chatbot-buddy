const axios = require("axios");

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const callGemini = async (prompt) => {
  try {
    const response = await axios.post(
      `${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );

    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    if (error.response?.status === 429) {
      return "I'm getting a bit overwhelmed right now. Could you try again in a moment?";
    }

    console.error("Gemini Error:", error.message);
    return "Something went wrong on my side. Please try again.";
  }
};

module.exports = callGemini;

const axios = require("axios");
require("dotenv").config();

async function analyzeResume(resumeText) {
  const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the following resume.

Return ONLY valid JSON.

DO NOT wrap the JSON inside \`\`\`json.
DO NOT add explanations.
DO NOT add markdown.

Return this format exactly:

{
  "atsScore": 0,
  "strengths": [],
  "missingSkills": [],
  "suggestions": [],
  "bestRoles": []
}

Resume:

${resumeText}
`;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-oss-20b:free",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "Resume AI",
        },
      }
    );

    let text = response.data.choices[0].message.content;

    // Remove markdown if AI still sends it
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return text;

  } catch (error) {
    console.log("STATUS:", error.response?.status);
    console.log("DATA:", error.response?.data);

    throw new Error("AI analysis failed.");
  }
}

module.exports = {
  analyzeResume,
};
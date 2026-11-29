import { generateResponse } from '../services/ai.services.js';

async function getResponse(req, res) {
  try {
    const { code } = req.body; // Expecting the code in the request body

    if (!code || !code.trim()) {
      return res.status(400).json({ error: "A valid 'code' string is required." });
    }

    const answer = await generateResponse(code.trim());

    const text = typeof answer === 'string'
  ? answer
  : answer.response || answer.review || JSON.stringify(answer);
    return res.status(200).json({ response: text });
  } catch (error) {
    console.error("Groq API Error:", error.message);
    return res.status(500).json({ error: "Failed to generate response." });
  }
}

export { getResponse };


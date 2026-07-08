const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.optimizeLinkedIn = async (req, res) => {
  try {
    const { headline, about, skills, experience } = req.body;

    const prompt = `
You are a LinkedIn Profile Expert.

Analyze this LinkedIn profile.

Return ONLY valid JSON in this format:

{
  "score":90,
  "headline":"",
  "about":"",
  "missingSkills":[],
  "suggestions":[]
}

Headline:
${headline}

About:
${about}

Skills:
${skills}

Experience:
${experience}
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    let content = response.choices[0].message.content;

    console.log(content);

    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(content);

    return res.json(result);

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
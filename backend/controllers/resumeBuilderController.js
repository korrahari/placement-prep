const Resume = require("../models/Resume");
const Groq = require("groq-sdk");

// Save Resume
exports.saveResume = async (req, res) => {
  try {
    const resume = new Resume(req.body);
    await resume.save();
    res.status(201).json({
      success: true,
      message: "Resume Saved Successfully",
      resume,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get All Resumes
exports.getResume = async (req, res) => {
  try {
    const resumes = await Resume.find();
    res.status(200).json({
      success: true,
      resumes,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Build Resume API
exports.buildFromProfile = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Build Resume API Working",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Improve Resume using AI
exports.improveResume = async (req, res) => {
  try {
    if (!process.env.GROQ_API_KEY) {
      return res.status(200).json({
        success: true,
        improved: {
          ...req.body,
          objective: (req.body.objective || "") + " (AI improved layout applied. Add GROQ_API_KEY for live AI content enhancement.)"
        }
      });
    }
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const prompt = `
You are an ATS Resume Expert.

Improve the following resume professionally.

Rules:
- Improve the career objective.
- Improve project descriptions.
- Improve experience descriptions.
- Improve achievements.
- Improve skills section if required.
- Correct grammar.
- Make the resume ATS-friendly.
- Keep ALL existing fields.
- Do NOT remove any data.
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT wrap JSON inside \`\`\`.

Resume:

${JSON.stringify(req.body, null, 2)}
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.5,
    });

    let improved = response.choices[0].message.content;

    improved = improved
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    improved = JSON.parse(improved);

    res.status(200).json({
      success: true,
      improved,
    });
  } catch (err) {
    console.error("Improve Resume Error:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
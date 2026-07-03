const Resume = require("../models/Resume");
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// =======================
// Save Resume
// =======================
exports.saveResume = async (req, res) => {
  try {
    console.log("===== SAVE RESUME REQUEST =====");
    console.log(req.body);

    const resume = new Resume(req.body);

    console.log("Collection Name:", Resume.collection.name);
    console.log("Database Name:", Resume.db.name);

    await resume.save();

    console.log("Saved ID:", resume._id);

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

// =======================
// Get All Resumes
// =======================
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

// =======================
// Build Resume API
// =======================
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

// =======================
// Improve Resume using AI
// =======================
exports.improveResume = async (req, res) => {
  try {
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

    // Remove markdown if AI returns it
    improved = improved
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Convert JSON string into object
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
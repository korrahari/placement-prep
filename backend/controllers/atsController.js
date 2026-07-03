const Groq = require("groq-sdk");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");
const path = require("path");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.checkATS = async (req, res) => {
  try {
    let resumeText = "";

    // Read Resume
    if (req.file) {
      const ext = path.extname(req.file.originalname).toLowerCase();

      if (ext === ".pdf") {
        const data = await pdf(req.file.buffer);
        resumeText = data.text;
      } else if (ext === ".docx") {
        const data = await mammoth.extractRawText({
          buffer: req.file.buffer,
        });
        resumeText = data.value;
      } else {
        return res.status(400).json({
          success: false,
          message: "Only PDF and DOCX files are supported.",
        });
      }
    } else {
      resumeText = req.body.resume || "";
    }

    if (!resumeText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Resume is empty.",
      });
    }

    const prompt = `
You are an ATS Resume Expert.

Analyze this resume.

Return ONLY valid JSON in this format:

{
  "score":90,
  "strengths":[],
  "weaknesses":[],
  "missingSkills":[],
  "suggestions":[]
}

Resume:

${resumeText}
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

    console.log("Groq Response:");
    console.log(content);

    // Remove markdown if present
    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(content);

    // Send response ONLY ONCE
    return res.status(200).json(result);

  } catch (err) {
    console.error("ATS Error:", err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
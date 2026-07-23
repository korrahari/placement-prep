const Groq = require("groq-sdk");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");
const path = require("path");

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

    if (!process.env.GROQ_API_KEY) {
      return res.status(200).json({
        score: 75,
        strengths: ["Clear section layout", "Good readable format"],
        weaknesses: ["Add more quantifiable achievements", "Highlight technical skills"],
        missingSkills: ["Cloud Platforms", "CI/CD Pipeline"],
        suggestions: ["Configure GROQ_API_KEY for real-time AI ATS evaluation."]
      });
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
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

    return res.status(200).json({
      score: 70,
      strengths: ["Standard structure detected"],
      weaknesses: ["Fallback score applied due to API error"],
      missingSkills: [],
      suggestions: [err.message || "Failed to parse AI output."]
    });
  }
};
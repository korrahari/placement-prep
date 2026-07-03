exports.matchJD = async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({
        message: "Resume and Job Description are required",
      });
    }

    const resumeWords = resumeText
      .toLowerCase()
      .split(/\W+/)
      .filter(Boolean);

    const jdWords = [
      ...new Set(
        jobDescription
          .toLowerCase()
          .split(/\W+/)
          .filter(Boolean)
      ),
    ];

    let matches = 0;

    jdWords.forEach((word) => {
      if (resumeWords.includes(word)) {
        matches++;
      }
    });

    const score = Math.round((matches / jdWords.length) * 100);

    res.json({
      score,
      matches,
      total: jdWords.length,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
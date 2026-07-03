const hr = require("../data/hr");

exports.generateInterview = async (req, res) => {

  const interview = [...hr]
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);

  res.json({
    subject: "Mixed",
    difficulty: "Mixed",
    totalQuestions: 10,
    questions: interview
  });

};
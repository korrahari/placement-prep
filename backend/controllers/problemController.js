const Problem = require('../models/Problem');

exports.listProblems = async (req, res) => {
  const problems = await Problem.find().limit(50);
  res.json(problems);
};

exports.createProblem = async (req, res) => {
  const p = await Problem.create(req.body);
  res.json(p);
};

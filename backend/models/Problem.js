const mongoose = require('mongoose');

const ProblemSchema = new mongoose.Schema({
  title: String,
  description: String,
  difficulty: { type: String, enum: ['easy','medium','hard'], default: 'easy' },
  sampleInput: String,
  sampleOutput: String,
  tags: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Problem', ProblemSchema);

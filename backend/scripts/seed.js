/**
 * Seed script: create demo admin user, sample quizzes and problems
 * Run: node scripts/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Quiz = require('../models/Quiz');
const Problem = require('../models/Problem');

async function run(){
  const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/placement';
  await mongoose.connect(MONGO);
  console.log('Connected');
  // Create admin
  const email = 'admin@example.com';
  let admin = await User.findOne({ email });
  if (!admin) {
    admin = await User.create({ name: 'Admin', email, password: await bcrypt.hash('Admin@123',10), role: 'admin' });
    console.log('Created admin');
  }
  // Create sample quiz
  const qcount = await Quiz.countDocuments();
  if (!qcount) {
    await Quiz.create({ title: 'Basic Aptitude', questions: [ { text: '2+2?', options: ['3','4','5'], answerIndex:1 } ] });
    console.log('Seeded quiz');
  }
  // Create sample problems
  const pcount = await Problem.countDocuments();
  if (!pcount) {
    await Problem.create({ title: 'Two Sum', description: 'Find two numbers', difficulty: 'easy' });
    console.log('Seeded problems');
  }
  process.exit(0);
}

run().catch(err=>{console.error(err); process.exit(1)});

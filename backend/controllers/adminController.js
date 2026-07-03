const User = require('../models/User');

exports.listUsers = async (req, res) => {
  const users = await User.find().select('-password').limit(200);
  res.json(users);
};

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mongoose = require('mongoose');

module.exports = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ','');
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    
    if (mongoose.connection.readyState === 1) {
      try {
        const user = await User.findById(decoded.id).select('-password');
        if (user) {
          req.user = user;
          return next();
        }
      } catch (dbErr) {
        // Fallthrough if MongoDB query fails
      }
    }

    // Offline / Demo user fallback
    req.user = {
      _id: decoded.id || "demo_user",
      id: decoded.id || "demo_user",
      name: "Student",
      email: "student@example.com",
      role: "student"
    };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

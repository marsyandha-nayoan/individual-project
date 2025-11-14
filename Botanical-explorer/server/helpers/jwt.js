const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET || 'botanical-secret-key-2024';

// Generate token
const signToken = (payload) => {
  return jwt.sign(payload, SECRET_KEY);
};

// Verify token
const verifyToken = (token) => {
  return jwt.verify(token, SECRET_KEY);
};

module.exports = { signToken, verifyToken };
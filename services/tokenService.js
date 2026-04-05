/**
 * Wraps JWT creation to keep controllers focused on business rules.
 */
const jwt = require('jsonwebtoken');
const ApiError = require('./apiError');

const signToken = (user) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new ApiError(500, 'JWT_SECRET must be configured');
  }

  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    secret,
    { expiresIn: process.env.JWT_EXPIRES || '1h' }
  );
};

module.exports = { signToken };

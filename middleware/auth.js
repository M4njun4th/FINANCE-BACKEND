/**
 * Auth middleware extracts and verifies the JWT, then attaches the user document.
 */
const jwt = require('jsonwebtoken');
const { User } = require('../modals/user');
const ApiError = require('../services/apiError');

const authenticate = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Authorization header missing or invalid');
    }

    const token = authHeader.split(' ')[1];
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new ApiError(500, 'JWT_SECRET is not configured');
    }

    const decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded.id);
    if (!user) {
      throw new ApiError(401, 'Token points to a deleted user');
    }

    if (user.status !== 'active') {
      throw new ApiError(403, 'User account is inactive');
    }

    req.user = { id: user._id.toString(), role: user.role, name: user.name, email: user.email };
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { authenticate };

/**
 * Simple middleware factory to gate routes by role membership.
 */
const ApiError = require('../services/apiError');

const requireRole = (...allowedRoles) => (req, _res, next) => {
  if (!req.user) {
    return next(new ApiError(401, 'Authentication required to determine permissions'));
  }

  if (!allowedRoles.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have access to perform this action'));
  }

  next();
};

module.exports = { requireRole };

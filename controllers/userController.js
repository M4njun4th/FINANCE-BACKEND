/**
 * Admin-only user management operations.
 */
const ApiError = require('../services/apiError');
const { User } = require('../modals/user');

const listUsers = async (_req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    next(err);
  }
};

const updateRole = async (req, res, next) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.userId,
      { role: req.body.role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updated) {
      throw new ApiError(404, 'User not found');
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.userId,
      { status: req.body.status },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updated) {
      throw new ApiError(404, 'User not found');
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

module.exports = { listUsers, updateRole, updateStatus };

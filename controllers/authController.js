/**
 * Handles registration and login so that consumers always receive a token and safe user data.
 */
const { User } = require('../modals/user');
const ApiError = require('../services/apiError');
const { signToken } = require('../services/tokenService');

const buildPublicUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
  status: user.status
});

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      throw new ApiError(409, 'Email already registered');
    }

    const user = await User.create({ name, email, password });
    const token = signToken(user);
    res.status(201).json({ token, user: buildPublicUser(user) });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new ApiError(401, 'Invalid credentials');
    }

    if (user.status !== 'active') {
      throw new ApiError(403, 'Account is inactive');
    }

    const isValid = await user.comparePassword(password);
    if (!isValid) {
      throw new ApiError(401, 'Invalid credentials');
    }

    const token = signToken(user);
    res.json({ token, user: buildPublicUser(user) });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };

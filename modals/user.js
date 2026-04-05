/**
 * User model capturing identity, role assignment, and activation status.
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const ROLES = ['viewer', 'analyst', 'admin'];
const STATUSES = ['active', 'inactive'];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: 'viewer' },
    status: { type: String, enum: STATUSES, default: 'active' }
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = {
  User: mongoose.model('User', userSchema),
  ROLES,
  STATUSES
};

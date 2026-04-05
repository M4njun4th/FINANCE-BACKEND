/**
 * Seeds an initial admin account when ADMIN_EMAIL and ADMIN_PASSWORD are configured.
 */
const { User } = require('../modals/user');

const seedAdminAccount = async () => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    return;
  }

  const existing = await User.findOne({ email: ADMIN_EMAIL });
  if (existing) {
    return;
  }

  await User.create({
    name: 'Admin Seed Account',
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: 'admin',
    status: 'active'
  });
};

module.exports = { seedAdminAccount };

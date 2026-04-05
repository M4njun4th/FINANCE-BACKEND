/**
 * Application entrypoint wiring routes, middleware, and the database connection.
 */
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const recordRoutes = require('./routes/recordRoutes');
const userRoutes = require('./routes/userRoutes');
const summaryRoutes = require('./routes/summaryRoutes');
const { errorHandler } = require('./middleware/errorHandler');
const { seedAdminAccount } = require('./services/seedService');

dotenv.config();

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.use('/api/auth', authRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/users', userRoutes);
app.use('/api/summary', summaryRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI must be set in the environment');
  }

  await mongoose.connect(process.env.MONGO_URI);
  await seedAdminAccount();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Finance backend listening on port ${PORT}`);
  });
};

startServer().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', error);
  process.exit(1);
});

module.exports = app;

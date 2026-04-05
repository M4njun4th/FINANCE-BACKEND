/**
 * Exposes aggregated dashboard data for different roles.
 */
const { buildDashboardSummary } = require('../services/summaryService');

const getSummary = async (_req, res, next) => {
  try {
    const summary = await buildDashboardSummary();
    res.json(summary);
  } catch (err) {
    next(err);
  }
};

module.exports = { getSummary };

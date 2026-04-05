/**
 * Builds dashboard-level summaries by aggregating the financial records store.
 */
const FinancialRecord = require('../modals/financialRecord');

const toNumber = (value) => (typeof value === 'number' ? value : 0);

const summarizeTotals = async (type) => {
  const pipeline = [
    { $match: { type } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ];

  const [result] = await FinancialRecord.aggregate(pipeline);
  return toNumber(result?.total);
};

const summarizeByCategory = async () => {
  const buckets = await FinancialRecord.aggregate([
    {
      $group: {
        _id: { category: '$category', type: '$type' },
        total: { $sum: '$amount' }
      }
    }
  ]);

  return buckets.reduce((acc, { _id, total }) => {
    const { category, type } = _id;
    if (!acc[category]) {
      acc[category] = { income: 0, expense: 0 };
    }
    acc[category][type] = toNumber(total);
    return acc;
  }, {});
};

const summarizeMonthlyTrend = async () => {
  const pipeline = [
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' }
        },
        income: {
          $sum: {
            $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0]
          }
        },
        expense: {
          $sum: {
            $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0]
          }
        }
      }
    },
    { $sort: { '_id.year': -1, '_id.month': -1 } },
    { $limit: 6 }
  ];

  const rows = await FinancialRecord.aggregate(pipeline);
  return rows.map(({ _id, income, expense }) => ({
    period: `${_id.year}-${String(_id.month).padStart(2, '0')}`,
    income: toNumber(income),
    expense: toNumber(expense)
  }));
};

const buildDashboardSummary = async () => {
  const [totalIncome, totalExpenses, categoryTotals, monthlyTrend, recentActivity] =
    await Promise.all([
      summarizeTotals('income'),
      summarizeTotals('expense'),
      summarizeByCategory(),
      summarizeMonthlyTrend(),
      FinancialRecord.find()
        .sort({ date: -1 })
        .limit(6)
        .select('amount type category date notes createdBy')
        .populate('createdBy', 'name email')
        .lean()
    ]);

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    categoryTotals,
    monthlyTrend,
    recentActivity
  };
};

module.exports = { buildDashboardSummary };

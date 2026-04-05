/**
 * CRUD operations for financial records with filtering support.
 */
const ApiError = require('../services/apiError');
const FinancialRecord = require('../modals/financialRecord');

const buildFilter = ({ type, category, startDate, endDate }) => {
  const filter = {};

  if (type) {
    filter.type = type;
  }
  if (category) {
    filter.category = category;
  }
  if (startDate || endDate) {
    filter.date = {};
  }
  if (startDate) {
    filter.date.$gte = new Date(startDate);
  }
  if (endDate) {
    filter.date.$lte = new Date(endDate);
  }

  return filter;
};

const createRecord = async (req, res, next) => {
  try {
    const values = { ...req.body, createdBy: req.user.id };
    const record = await FinancialRecord.create(values);
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
};

const listRecords = async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const filter = buildFilter(req.query);
    const skip = (page - 1) * limit;

    const [records, total] = await Promise.all([
      FinancialRecord.find(filter)
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit)
        .populate('createdBy', 'name email')
        .lean(),
      FinancialRecord.countDocuments(filter)
    ]);

    res.json({
      data: records,
      meta: { total, page, limit }
    });
  } catch (err) {
    next(err);
  }
};

const getRecord = async (req, res, next) => {
  try {
    const record = await FinancialRecord.findById(req.params.recordId)
      .populate('createdBy', 'name email')
      .lean();

    if (!record) {
      throw new ApiError(404, 'Record not found');
    }

    res.json(record);
  } catch (err) {
    next(err);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const updated = await FinancialRecord.findByIdAndUpdate(
      req.params.recordId,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      throw new ApiError(404, 'Record not found');
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    const deleted = await FinancialRecord.findByIdAndDelete(req.params.recordId);
    if (!deleted) {
      throw new ApiError(404, 'Record not found');
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createRecord,
  listRecords,
  getRecord,
  updateRecord,
  deleteRecord
};

/**
 * Validation rules for financial record operations.
 */
const Joi = require('joi');

const createRecordSchema = Joi.object({
  amount: Joi.number().positive().required(),
  type: Joi.string().valid('income', 'expense').required(),
  category: Joi.string().trim().required(),
  date: Joi.date().iso().optional(),
  notes: Joi.string().trim().max(500).allow('', null)
});

const updateRecordSchema = Joi.object({
  amount: Joi.number().positive().optional(),
  type: Joi.string().valid('income', 'expense').optional(),
  category: Joi.string().trim().optional(),
  date: Joi.date().iso().optional(),
  notes: Joi.string().trim().max(500).allow('', null).optional()
}).min(1);

const recordFilterSchema = Joi.object({
  type: Joi.string().valid('income', 'expense'),
  category: Joi.string().trim(),
  startDate: Joi.date().iso(),
  endDate: Joi.date().iso(),
  limit: Joi.number().integer().min(1).max(100).default(20),
  page: Joi.number().integer().min(1).default(1)
});

module.exports = {
  createRecordSchema,
  updateRecordSchema,
  recordFilterSchema
};

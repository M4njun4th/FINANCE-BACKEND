/**
 * Validation rules for user management workflows.
 */
const Joi = require('joi');
const { ROLES, STATUSES } = require('../modals/user');

const updateRoleSchema = Joi.object({
  role: Joi.string()
    .valid(...ROLES)
    .required()
});

const updateStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...STATUSES)
    .required()
});

module.exports = {
  updateRoleSchema,
  updateStatusSchema
};

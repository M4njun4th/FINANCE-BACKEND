/**
 * Validation rules for authentication requests.
 */
const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().trim().min(3).max(60).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(8).max(64).required()
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required()
});

module.exports = {
  registerSchema,
  loginSchema
};

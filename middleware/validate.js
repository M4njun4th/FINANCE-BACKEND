/**
 * Middleware to run Joi validations and normalize request data.
 */
const ApiError = require('../services/apiError');

const validateRequest = (schema, source = 'body') => (req, _res, next) => {
  const { error, value } = schema.validate(req[source], {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    const message = error.details.map((detail) => detail.message).join('; ');
    return next(new ApiError(400, message.trim(), error.details));
  }

  req[source] = value;
  next();
};

module.exports = { validateRequest };

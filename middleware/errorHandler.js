/**
 * Centralizes error formatting for API responses.
 */
const errorHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;
  const payload = {
    message: err.message || 'An unexpected error occurred'
  };

  if (err.details) {
    payload.details = err.details;
  }

  if (status === 500) {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  res.status(status).json(payload);
};

module.exports = { errorHandler };

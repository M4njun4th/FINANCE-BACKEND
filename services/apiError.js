/**
 * Custom API error wrapper to standardize error handling across controllers.
 */
class ApiError extends Error {
  constructor(status, message, details = null) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

module.exports = ApiError;

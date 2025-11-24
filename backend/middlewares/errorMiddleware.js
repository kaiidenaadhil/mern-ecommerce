const { logger } = require("../utils/logger");

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  // Log error to file & console via winston
  logger.error({
    message: err.message,
    stack: err.stack,
    status: statusCode,
    path: req.originalUrl,
    method: req.method,
  });

  res.status(statusCode).json({
    success: false,
    message: err.message || "Server Error",
  });
};

module.exports = { errorHandler };

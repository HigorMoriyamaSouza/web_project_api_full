
const fs = require('fs');
const path = require('path');
const winston = require('winston');
const expressWinston = require('express-winston');

// Ensure the logs directory exists.
const logsDirectory = path.join(__dirname, '..', 'logs');

fs.mkdirSync(logsDirectory, { recursive: true });

// JSON log format with timestamps.
const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json(),
);

// Log incoming HTTP requests.
const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({
      filename: path.join(logsDirectory, 'request.log'),
    }),
  ],
  format: logFormat,
  requestWhitelist: ['method', 'originalUrl'],
  responseWhitelist: ['statusCode'],
  bodyWhitelist: [],
});

// Log application errors.
const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({
      filename: path.join(logsDirectory, 'error.log'),
    }),
  ],
  format: logFormat,
  requestWhitelist: ['method', 'originalUrl'],
  responseWhitelist: ['statusCode'],
  bodyWhitelist: [],
});

module.exports = {
  requestLogger,
  errorLogger,
};

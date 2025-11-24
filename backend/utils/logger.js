const { createLogger, transports, format } = require("winston");
const morgan = require("morgan");
const path = require("path");
const fs = require("fs");

const env = process.env.NODE_ENV || "development";
const isDev = env !== "production";

const logsDir = path.join(__dirname, "..", "logs");

// Helper: always ensure logs directory exists
const ensureLogsDir = () => {
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }
};

// Make sure it exists before anything else
ensureLogsDir();

// Convert meta data nicely
const formatMeta = (meta) => {
  const entries = Object.entries(meta).filter(
    ([key, value]) =>
      !["level", "message", "timestamp", "stack"].includes(key) &&
      value !== undefined &&
      value !== null &&
      value !== ""
  );

  if (!entries.length) return "None";
  return entries.map(([k, v]) => `  ${k.padEnd(12)} : ${v}`).join("\n");
};

const logFormat = format.combine(
  format.errors({ stack: true }),
  format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  format.printf((info) => {
    const { timestamp, level, message, stack, ...meta } = info;

    return `
==================== ${level.toUpperCase()} ====================
Timestamp : ${timestamp}
Message   : ${message}

Meta:
${formatMeta(meta)}

Stack:
${stack || "No Stack Trace"}

====================================================================
`;
  })
);

const logger = createLogger({
  level: process.env.LOG_LEVEL || (isDev ? "debug" : "info"),
  format: logFormat,
  transports: [
    new transports.Console({
      level: isDev ? "debug" : "info",
      format: format.combine(format.colorize({ all: true }), logFormat),
    }),
    new transports.File({
      filename: path.join(logsDir, "error.log"),
      level: "error",
    }),
    new transports.File({
      filename: path.join(logsDir, "combined.log"),
    }),
  ],
});

// Access log stream – ensure dir exists first just in case
ensureLogsDir();
const accessLogStream = fs.createWriteStream(
  path.join(logsDir, "access.log"),
  { flags: "a" }
);

const morganAccessLogger = morgan(
  (tokens, req, res) => {
    const rawDate = tokens.date(req, res, "clf");
    const readableDate = rawDate.replace(/\//g, "-");

    return `${readableDate} | ${tokens.method(req, res)} ${tokens.url(
      req,
      res
    )} | Status: ${tokens.status(req, res)} | Time: ${tokens[
      "response-time"
    ](req, res)} ms`;
  },
  { stream: accessLogStream }
);

module.exports = { logger, morganAccessLogger };

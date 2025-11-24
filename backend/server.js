const express = require("express");
const dotenv = require("dotenv");

// ---------------------------------------
// Load .env from /config directory (YOUR REQUIREMENT)
// ---------------------------------------
dotenv.config({ path: './config/.env' });

const connectDB = require("./config/db");
const { logger, morganAccessLogger } = require("./utils/logger");
const { errorHandler } = require("./middlewares/errorMiddleware");

// ---------------------------------------
// Debug - Check if .env loaded correctly
// REMOVE after testing
// ---------------------------------------
console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

// ---------------------------------------
// Connect to MongoDB
// ---------------------------------------
connectDB();

// Create app
const app = express();

// Access logs (HTTP request logs)
app.use(morganAccessLogger);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Force error for testing logs
app.get("/error-test", (req, res, next) => {
  try {
    throw new Error("Test error for enterprise logging");
  } catch (err) {
    next(err);
  }
});

// Auth routes
app.use("/api/auth", require("./routes/authRoutes"));

// Error middleware (MUST remain LAST)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});

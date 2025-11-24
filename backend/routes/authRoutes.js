const express = require("express");
const {
  register,
  activate,
  login,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Register
router.post("/register", register);

// Activate account
router.get("/activate/:token", activate);

// Login
router.post("/login", login);

// Forgot password
router.post("/forgot-password", forgotPassword);

// Reset password
router.post("/reset-password/:token", resetPassword);

// Example protected route
router.get("/profile", protect, (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;

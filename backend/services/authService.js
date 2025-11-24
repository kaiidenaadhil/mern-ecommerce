const crypto = require("crypto");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

class AuthService {
  // REGISTER
  async registerUser({ fullname, email, mobile, username, password }) {
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      const error = new Error("Email already exists");
      error.statusCode = 400;
      throw error;
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      const error = new Error("Username already exists");
      error.statusCode = 400;
      throw error;
    }

    const user = await User.create({
      fullname,
      email,
      mobile,
      username,
      password,
      role: "user",
      status: "Pending",
    });

    const activationToken = user.createActivationToken();
    await user.save({ validateBeforeSave: false });

    const activationUrl = `${process.env.FRONTEND_URL}/activate/${activationToken}`;

    await sendEmail({
      to: user.email,
      subject: "Activate your account",
      html: `
        <h3>Hi ${user.fullname},</h3>
        <p>Thanks for registering. Click the link below to activate your account:</p>
        <a href="${activationUrl}" target="_blank">${activationUrl}</a>
        <p>This link expires in 24 hours.</p>
      `,
    });

    return {
      message: "Registration successful. Please check your email to activate your account.",
    };
  }

  // ACTIVATE
  async activateAccount(token) {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      activationToken: hashedToken,
      activationExpires: { $gt: Date.now() },
    });

    if (!user) {
      const error = new Error("Activation link is invalid or has expired");
      error.statusCode = 400;
      throw error;
    }

    user.isActive = true;
    user.status = "Active";
    user.activationToken = undefined;
    user.activationExpires = undefined;

    await user.save();

    return {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      username: user.username,
      mobile: user.mobile,
      role: user.role,
      status: user.status,
      token: generateToken(user._id),
    };
  }

  // LOGIN
  async loginUser({ email, password }) {
    const user = await User.findOne({ email });

    if (!user) {
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    if (user.status !== "Active") {
      const error = new Error(
        `Your account is currently ${user.status}. Please contact support.`
      );
      error.statusCode = 403;
      throw error;
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    return {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      username: user.username,
      mobile: user.mobile,
      role: user.role,
      status: user.status,
      token: generateToken(user._id),
    };
  }

  // FORGOT PASSWORD
  async forgotPassword(email) {
    const user = await User.findOne({ email });
    if (!user) {
      const error = new Error("No user found with this email");
      error.statusCode = 404;
      throw error;
    }

    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    await sendEmail({
      to: user.email,
      subject: "Password reset request",
      html: `
        <h3>Hi ${user.fullname},</h3>
        <p>You requested a password reset.</p>
        <p>Click the link below to reset your password:</p>
        <a href="${resetUrl}" target="_blank">${resetUrl}</a>
        <p>If you did not request this, please ignore this email.</p>
      `,
    });

    return {
      message: "Password reset email sent",
    };
  }

  // RESET PASSWORD
  async resetPassword(token, newPassword) {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      const error = new Error("Reset link is invalid or has expired");
      error.statusCode = 400;
      throw error;
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    return {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      username: user.username,
      mobile: user.mobile,
      role: user.role,
      status: user.status,
      token: generateToken(user._id),
    };
  }
}

module.exports = new AuthService();

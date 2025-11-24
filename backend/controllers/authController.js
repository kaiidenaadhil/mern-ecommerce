const authService = require("../services/authService");

exports.register = async (req, res, next) => {
  try {
    const data = await authService.registerUser(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.activate = async (req, res, next) => {
  try {
    const token = req.params.token;
    const data = await authService.activateAccount(token);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const data = await authService.loginUser(req.body);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const data = await authService.forgotPassword(email);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const token = req.params.token;
    const { password } = req.body;
    const data = await authService.resetPassword(token, password);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        return next(error);
      }

      return next();
    } catch (err) {
      err.statusCode = 401;
      err.message = "Not authorized, token failed";
      return next(err);
    }
  }

  const error = new Error("Not authorized, no token");
  error.statusCode = 401;
  next(error);
};

// Optional: role-based access
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      const error = new Error("Not authorized for this action");
      error.statusCode = 403;
      return next(error);
    }
    next();
  };
};

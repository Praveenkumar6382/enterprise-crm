const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.role) {
      return res.status(403).json({
        success: false,
        message: "Role not found",
      });
    }

    if (!roles.includes(req.role)) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    next();
  };
};

module.exports = authorize;
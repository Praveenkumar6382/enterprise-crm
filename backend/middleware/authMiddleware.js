const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization; // ✅ FIXED

  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized - No header" });
  }

  try {
    const token = authHeader.split(" ")[1]; // safer than replace

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized - Invalid token" });
  }
};

const jwt = require("jsonwebtoken");

const requireAdmin = (req, res, next) => {
  const token = req.cookies?.admin_token;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      { algorithms: ["HS256"] }
    );

    const adminEmails = (process.env.ADMIN_EMAILS || "")
      .split(",")
      .map(email => email.trim().toLowerCase())
      .filter(Boolean);

    if (
      decoded.role !== "admin" ||
      !adminEmails.includes(decoded.email?.toLowerCase())
    ) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired session"
    });
  }
};

module.exports = requireAdmin;

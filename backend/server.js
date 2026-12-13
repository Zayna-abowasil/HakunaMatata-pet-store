
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");

const {
  apiLimiter,
  loginLimiter,
  uploadLimiter
} = require("./middleware/rateLimitMiddleware");

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

const isProduction =
  process.env.NODE_ENV === "production";

// Check required environment variables
const requiredEnv = [
  "GOOGLE_CLIENT_ID",
  "ADMIN_EMAILS",
  "JWT_SECRET"
];

for (const key of requiredEnv) {
  if (!process.env[key]?.trim()) {
    console.error(`Missing environment variable: ${key}`);
    process.exit(1);
  }
}

// Security settings
app.disable("x-powered-by");

// HTTP Security Headers
app.use(helmet({
  strictTransportSecurity: isProduction
    ? {
        maxAge: 31536000,
        includeSubDomains: false
      }
    : false
}));

// CORS
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true
}));

// Rate limiting
app.use("/api", apiLimiter);
app.use("/api/auth/google", loginLimiter);
app.use("/api/upload", uploadLimiter);

// CSRF protection
app.use("/api", (req, res, next) => {
  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (safeMethods.includes(req.method)) {
    return next();
  }

  const origin = req.get("Origin");

  if (origin !== FRONTEND_URL) {
    return res.status(403).json({
      message: "Invalid request origin"
    });
  }

  next();
});

// Middleware
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

// API Routes
app.use("/api/products", productRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/auth", authRoutes);

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "HakunaMatata Backend is running!",
    database: "Connected"
  });
});

// Port
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(
      `Server running on port ${PORT}`
    );
  });
};

startServer();

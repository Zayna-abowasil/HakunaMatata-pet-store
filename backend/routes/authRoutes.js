
const express = require("express");
const { OAuth2Client } = require("google-auth-library");
const jwt = require("jsonwebtoken");
const requireAdmin = require("../middleware/authMiddleware");

const router = express.Router();

const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID
);

const adminEmails = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map(email => email.trim().toLowerCase())
  .filter(Boolean);

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/"
};

// POST - Google Login
router.post("/google", async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        message: "Google credential is required"
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const user = ticket.getPayload();

    if (
      !user ||
      !user.email_verified ||
      !adminEmails.includes(user.email?.toLowerCase())
    ) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const token = jwt.sign(
      {
        sub: user.sub,
        email: user.email,
        name: user.name,
        picture: user.picture,
        role: "admin"
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "8h",
        algorithm: "HS256"
      }
    );

    res.cookie("admin_token", token, {
      ...cookieOptions,
      maxAge: 8 * 60 * 60 * 1000
    });

    res.set("Cache-Control", "no-store");

    res.json({
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email,
        picture: user.picture
      }
    });

  } catch (error) {
    console.error("Google login failed");

    res.status(401).json({
      message: "Google authentication failed"
    });
  }
});

// GET - Check current session
router.get("/me", requireAdmin, (req, res) => {
  res.set("Cache-Control", "no-store");

  res.status(200).json({
    user: {
      name: req.user.name,
      email: req.user.email,
      picture: req.user.picture,
      role: req.user.role
    }
  });
});

// POST - Logout
router.post("/logout", (req, res) => {
  res.clearCookie("admin_token", cookieOptions);

  res.status(200).json({
    message: "Logout successful"
  });
});

module.exports = router;

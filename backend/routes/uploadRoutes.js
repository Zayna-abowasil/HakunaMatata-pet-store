
const express = require("express");
const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const requireAdmin = require("../middleware/authMiddleware");

const router = express.Router();

// Temporary image storage in memory
const storage = multer.memoryStorage();

// Upload settings
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG and WEBP are allowed"));
    }
  },
});

// POST - Upload image (Admin only)
router.post(
  "/",
  requireAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "No image provided",
        });
      }

      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            asset_folder: "hakunamatata/products",
            resource_type: "image",
            allowed_formats: ["jpg", "jpeg", "png", "webp"],
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );

        stream.end(req.file.buffer);
      });

      res.status(201).json({
        message: "Image uploaded successfully",
        imageUrl: result.secure_url,
        publicId: result.public_id,
      });

    } catch (error) {
      console.error("Upload error:", error);

      res.status(500).json({
        message: "Failed to upload image",
      });
    }
  }
);

// Handle upload validation errors
router.use((error, req, res, next) => {
  res.status(400).json({
    message: error.message,
  });
});

module.exports = router;

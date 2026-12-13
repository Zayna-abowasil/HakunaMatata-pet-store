
const cloudinary = require("../config/cloudinary");
const Product = require("../models/Product");

// Validate product image
async function validateProductImage(publicId, imageUrl) {
  if (!publicId || !imageUrl) {
    return false;
  }

  try {
    const resource = await cloudinary.api.resource(publicId, {
      resource_type: "image",
      type: "upload"
    });

    return (
      resource.asset_folder === "hakunamatata/products" &&
      resource.secure_url === imageUrl
    );

  } catch (error) {
    console.error("Image validation error:", error.message);
    return false;
  }
}

// Delete unused product image
async function deleteUnusedImage(publicId, imageUrl) {
  if (!publicId || !imageUrl) {
    return false;
  }

  try {
    // Check if another product uses the image
    const existingProduct = await Product.exists({
      $or: [
        { imagePublicId: publicId },
        { image: imageUrl }
      ]
    });

    if (existingProduct) {
      return false;
    }

    // Validate image before deletion
    const isValid = await validateProductImage(
      publicId,
      imageUrl
    );

    if (!isValid) {
      return false;
    }

    // Delete unused image from Cloudinary
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
      invalidate: true
    });

    return result.result === "ok";

  } catch (error) {
    console.error("Image cleanup error:", error.message);
    return false;
  }
}

module.exports = {
  deleteUnusedImage,
  validateProductImage
};

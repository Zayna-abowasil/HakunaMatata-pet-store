
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const requireAdmin = require("../middleware/authMiddleware");
const withProductLock = require("../utils/productLock");

const {
  validateProductImage,
  deleteUnusedImage
} = require("../utils/cloudinaryUtils");

const DEFAULT_IMAGE = "/images/logo.webp";

// GET - Get all products (Public)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json(products);

  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      message: "Failed to get products"
    });
  }
});

// POST - Add new product (Admin only)
router.post("/", requireAdmin, async (req, res) => {
  try {
    await withProductLock(async () => {
      const {
        nameAr,
        nameHe,
        price,
        category,
        image = DEFAULT_IMAGE,
        imagePublicId = ""
      } = req.body;

      if (image !== DEFAULT_IMAGE) {
        const isValid = await validateProductImage(
          imagePublicId,
          image
        );

        if (!isValid) {
          return res.status(400).json({
            message: "Invalid product image"
          });
        }
      }

      const product = new Product({
        nameAr,
        nameHe,
        price,
        category,
        image,
        imagePublicId:
          image === DEFAULT_IMAGE ? "" : imagePublicId
      });

      const savedProduct = await product.save();

      res.status(201).json(savedProduct);
    });

  } catch (error) {
    console.error("Product error:", error);

    res.status(
      error.name === "ValidationError" ? 400 : 500
    ).json({
      message: "Failed to add product"
    });
  }
});

// PUT - Update product (Admin only)
router.put("/:id", requireAdmin, async (req, res) => {
  try {
    await withProductLock(async () => {
      const oldProduct = await Product.findById(
        req.params.id
      );

      if (!oldProduct) {
        return res.status(404).json({
          message: "Product not found"
        });
      }

      const {
        nameAr,
        nameHe,
        price,
        category,
        image = oldProduct.image,
        imagePublicId = oldProduct.imagePublicId || ""
      } = req.body;

      const imageChanged =
        image !== oldProduct.image ||
        imagePublicId !== (oldProduct.imagePublicId || "");

      if (imageChanged && image !== DEFAULT_IMAGE) {
        const isValid = await validateProductImage(
          imagePublicId,
          image
        );

        if (!isValid) {
          return res.status(400).json({
            message: "Invalid product image"
          });
        }
      }

      const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        {
          nameAr,
          nameHe,
          price,
          category,
          image,
          imagePublicId:
            image === DEFAULT_IMAGE ? "" : imagePublicId
        },
        {
          returnDocument: "after",
          runValidators: true
        }
      );

      if (!updatedProduct) {
        return res.status(404).json({
          message: "Product not found"
        });
      }

      // Delete old image after successful update
      if (
        imageChanged &&
        oldProduct.image !== image &&
        oldProduct.image !== DEFAULT_IMAGE &&
        oldProduct.imagePublicId
      ) {
        await deleteUnusedImage(
          oldProduct.imagePublicId,
          oldProduct.image
        );
      }

      res.status(200).json(updatedProduct);
    });

  } catch (error) {
    console.error("Update product error:", error);

    res.status(
      error.name === "ValidationError" ||
      error.name === "CastError" ? 400 : 500
    ).json({
      message: "Failed to update product"
    });
  }
});

// DELETE - Delete product (Admin only)
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    await withProductLock(async () => {
      const deletedProduct = await Product.findByIdAndDelete(
        req.params.id
      );

      if (!deletedProduct) {
        return res.status(404).json({
          message: "Product not found"
        });
      }

      // Delete image after successful product deletion
      if (
        deletedProduct.image !== DEFAULT_IMAGE &&
        deletedProduct.imagePublicId
      ) {
        await deleteUnusedImage(
          deletedProduct.imagePublicId,
          deletedProduct.image
        );
      }

      res.status(200).json({
        message: "Product deleted successfully"
      });
    });

  } catch (error) {
    console.error("Delete product error:", error);

    res.status(
      error.name === "CastError" ? 400 : 500
    ).json({
      message: "Failed to delete product"
    });
  }
});

module.exports = router;

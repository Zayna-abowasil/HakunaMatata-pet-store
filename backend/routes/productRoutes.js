
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const requireAdmin = require("../middleware/authMiddleware");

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
    const {
      nameAr,
      nameHe,
      price,
      category,
      image
    } = req.body;

    const product = new Product({
      nameAr,
      nameHe,
      price,
      category,
      image
    });

    const savedProduct = await product.save();

    res.status(201).json(savedProduct);

  } catch (error) {
    console.error("Product error:", error);

    res.status(error.name === "ValidationError" ? 400 : 500).json({
      message: "Failed to add product"
    });
  }
});

// PUT - Update product (Admin only)
router.put("/:id", requireAdmin, async (req, res) => {
  try {
    const {
      nameAr,
      nameHe,
      price,
      category,
      image
    } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        nameAr,
        nameHe,
        price,
        category,
        image
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(updatedProduct);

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
    const deletedProduct = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    console.error("Delete product error:", error);

    res.status(error.name === "CastError" ? 400 : 500).json({
      message: "Failed to delete product"
    });
  }
});

module.exports = router;

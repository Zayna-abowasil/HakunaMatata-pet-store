const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    nameAr: {
      type: String,
      required: true,
      trim: true
    },

    nameHe: {
      type: String,
      required: true,
      trim: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    category: {
      type: String,
      required: true,
      enum: [
        "dogs",
        "cats",
        "birds",
        "fish",
        "small-pets"
      ]
    },

    image: {
      type: String,
      default: "/images/logo.webp"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Product", productSchema);
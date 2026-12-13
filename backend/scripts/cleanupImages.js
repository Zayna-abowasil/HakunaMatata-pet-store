
require("dotenv").config();
const readline = require("node:readline/promises");

const mongoose = require("mongoose");
const cloudinary = require("../config/cloudinary");
const connectDB = require("../config/db");
const Product = require("../models/Product");

const PRODUCT_FOLDER = "hakunamatata/products";

// Protect images uploaded within the last 24 hours
const MIN_IMAGE_AGE = 24 * 60 * 60 * 1000;

function isOldEnough(createdAt) {
  const createdTime = new Date(createdAt).getTime();

  return (
    Number.isFinite(createdTime) &&
    Date.now() - createdTime >= MIN_IMAGE_AGE
  );
}

async function cleanupImages() {
  try {
    await connectDB();

    console.log("Starting image cleanup check...");

    // Get all products from MongoDB
    const products = await Product.find()
      .select("image imagePublicId")
      .lean();

    const usedPublicIds = new Set(
      products
        .map((product) => product.imagePublicId)
        .filter(Boolean)
    );

    const usedUrls = new Set(
      products
        .map((product) => product.image)
        .filter(Boolean)
    );

    // Get images from Cloudinary
    let images = [];
    let nextCursor;

    do {
      const result = await cloudinary.search
        .expression(
          `asset_folder="${PRODUCT_FOLDER}" AND resource_type:image`
        )
        .max_results(100)
        .next_cursor(nextCursor)
        .execute();

      images.push(...result.resources);
      nextCursor = result.next_cursor;

    } while (nextCursor);

    // Find unused images
    const unusedCandidates = images.filter((image) => {
      return (
        image.asset_folder === PRODUCT_FOLDER &&
        image.type === "upload" &&
        !usedPublicIds.has(image.public_id) &&
        !usedUrls.has(image.secure_url)
      );
    });

    // Protect recently uploaded images
    const protectedImages = unusedCandidates.filter(
      (image) => !isOldEnough(image.created_at)
    );

    const unusedImages = unusedCandidates.filter(
      (image) => isOldEnough(image.created_at)
    );

    console.log("\n===== DRY RUN RESULTS =====");

    console.log("Products in MongoDB:", products.length);
    console.log("Images in Cloudinary folder:", images.length);
    console.log("Protected recent images:", protectedImages.length);
    console.log("Potentially unused images:", unusedImages.length);

    console.table(
      unusedImages.map((image) => ({
        publicId: image.public_id,
        createdAt: image.created_at,
        format: image.format,
      }))
    );

    // Dry run by default
    if (!process.argv.includes("--delete")) {
      console.log("\nDry run completed.");
      console.log("No images were deleted.");
      return;
    }

    if (unusedImages.length === 0) {
      console.log("No eligible unused images found.");
      return;
    }

    // Maintenance safety confirmation
    console.log("\nWARNING:");
    console.log("Stop all backend servers before deleting images.");
    console.log("Make sure no product updates or uploads are running.");

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    let answer;

    try {
      answer = await rl.question(
        `Delete ${unusedImages.length} candidate images? Type DELETE to confirm: `
      );
    } finally {
      rl.close();
    }

    if (answer.trim() !== "DELETE") {
      console.log("Cleanup cancelled.");
      return;
    }

    let deletedCount = 0;
    let skippedCount = 0;

    for (const image of unusedImages) {
      try {
        const resource = await cloudinary.api.resource(
          image.public_id,
          {
            resource_type: "image",
            type: "upload",
          }
        );

        // Validate image before deletion
        if (
          resource.asset_folder !== PRODUCT_FOLDER ||
          resource.secure_url !== image.secure_url ||
          resource.asset_id !== image.asset_id ||
          !isOldEnough(resource.created_at)
        ) {
          skippedCount++;
          continue;
        }

        // Check MongoDB again
        const existingProduct = await Product.exists({
          $or: [
            { imagePublicId: resource.public_id },
            { image: resource.secure_url },
          ],
        });

        if (existingProduct) {
          console.log("Skipped used image:", image.public_id);
          skippedCount++;
          continue;
        }

        // Delete unused image
        const result = await cloudinary.uploader.destroy(
          resource.public_id,
          {
            resource_type: "image",
            type: "upload",
            invalidate: true,
          }
        );

        if (result.result === "ok") {
          deletedCount++;
          console.log("Deleted:", image.public_id);
        } else {
          skippedCount++;
        }

      } catch (error) {
        skippedCount++;
        console.error("Cleanup error:", error.message);
      }
    }

    console.log("\n===== CLEANUP RESULTS =====");
    console.log("Deleted images:", deletedCount);
    console.log("Skipped images:", skippedCount);

  } catch (error) {
    console.error("Cleanup check failed:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
}

cleanupImages();

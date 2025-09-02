import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

// Ensure environment variables are loaded
dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Verify configuration (silent check)
if (
  !process.env.CLOUDINARY_CLOUD_NAME ||
  !process.env.CLOUDINARY_API_KEY ||
  !process.env.CLOUDINARY_API_SECRET
) {
  throw new Error("Cloudinary configuration is incomplete!");
}

// Upload a single image buffer to Cloudinary
export const uploadBuffer = (file, folder = "ok-officer") => {
  return new Promise((resolve, reject) => {
    if (!file || !file.buffer) {
      return reject(new Error("No file buffer provided"));
    }

    // Check file size (Cloudinary has a 100MB limit for free accounts)
    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.buffer.length > maxSize) {
      return reject(
        new Error(
          `File size too large. Maximum size is 100MB. Current size: ${(
            file.buffer.length /
            (1024 * 1024)
          ).toFixed(2)}MB`
        )
      );
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [{ quality: "auto:good" }, { fetch_format: "auto" }],
        allowed_formats: ["jpg", "jpeg", "png", "gif", "webp"],
        timeout: 60000, // 60 seconds timeout
      },
      (err, result) => {
        if (err) {
          return reject(err);
        }
        resolve(result);
      }
    );

    stream.end(file.buffer);
  });
};

// Upload multiple images
export const uploadMultipleImages = async (files, folder = "ok-officer") => {
  if (!files || !Array.isArray(files)) {
    return [];
  }

  const uploadPromises = files.map((file) => uploadBuffer(file, folder));

  try {
    const results = await Promise.all(uploadPromises);
    return results.map((result) => result.secure_url);
  } catch (error) {
    console.error("Error uploading multiple images:", error);
    throw error;
  }
};

// Delete image from Cloudinary
export const deleteImage = (publicId) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(publicId, (err, result) => {
      if (err) {
        console.error("Cloudinary delete error:", err);
        return reject(err);
      }
      resolve(result);
    });
  });
};

// Extract public ID from Cloudinary URL
export const getPublicIdFromUrl = (url) => {
  if (!url) return null;

  const matches = url.match(/\/v\d+\/([^/]+)\.\w+$/);
  return matches ? matches[1] : null;
};

export default cloudinary;

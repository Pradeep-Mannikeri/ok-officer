import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Test connection
async function testCloudinary() {
  try {
    console.log("Testing Cloudinary connection...");
    
    // Test with a simple text upload
    const result = await cloudinary.uploader.upload("data:text/plain;base64,SGVsbG8gV29ybGQ=", {
      resource_type: "raw",
      public_id: "test-connection"
    });
    
    console.log("✅ Cloudinary connection successful!");
    console.log("Test file URL:", result.secure_url);
    
    // Clean up test file
    await cloudinary.uploader.destroy("test-connection", { resource_type: "raw" });
    console.log("✅ Test file cleaned up");
    
  } catch (error) {
    console.error("❌ Cloudinary connection failed:");
    console.error("Error:", error.message);
    console.error("Full error:", error);
  }
}

testCloudinary();
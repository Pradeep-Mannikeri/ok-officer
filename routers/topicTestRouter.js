import express from "express";
import {
  createTopicTest,
  getAllTopicTests,
  getQuestionsByIds,
  getTopicTestById,
  updateTopicTest,
  deleteTopicTest,
} from "../controllers/topicTestControllers.js";
import upload from "../middlewares/upload.js";
import multer from "multer";

const router = express.Router();

const uploadMiddleware = upload.fields([
  { name: "image1", maxCount: 1 },
  { name: "image2", maxCount: 1 },
  { name: "image3", maxCount: 1 },
  { name: "image4", maxCount: 1 },
  { name: "image5", maxCount: 1 },
  { name: "image6", maxCount: 1 },
  { name: "image7", maxCount: 1 },
  { name: "image8", maxCount: 1 },
  { name: "image9", maxCount: 1 },
  { name: "image10", maxCount: 1 },
  { name: "image11", maxCount: 1 },
  { name: "image12", maxCount: 1 },
  { name: "image13", maxCount: 1 },
]);

router.post(
  "/",
  (req, res, next) => {
    uploadMiddleware(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        // A Multer error occurred when uploading
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            success: false,
            msg: `File too large. Maximum file size is 20MB. File: ${err.field}`,
          });
        } else if (err.code === "LIMIT_FILE_COUNT") {
          return res.status(400).json({
            success: false,
            msg: "Too many files uploaded. Maximum 13 files allowed.",
          });
        } else if (err.code === "LIMIT_FIELD_COUNT") {
          return res.status(400).json({
            success: false,
            msg: "Too many fields in form data.",
          });
        } else {
          return res.status(400).json({
            success: false,
            msg: `Upload error: ${err.message}`,
          });
        }
      } else if (err) {
        // An unknown error occurred
        return res.status(400).json({
          success: false,
          msg: err.message || "File upload failed",
        });
      }
      next();
    });
  },
  createTopicTest
);
router.get("/aptitude/:id", getAllTopicTests);
router.get("/reasoning/:id", getAllTopicTests);
router.get("/english/:id", getAllTopicTests);
router.get("/computer/:id", getAllTopicTests);
router.get("/questions", getQuestionsByIds);
router.get("/:id", getTopicTestById);
router.patch("/:id", updateTopicTest);
router.delete("/:id", deleteTopicTest);

export default router;

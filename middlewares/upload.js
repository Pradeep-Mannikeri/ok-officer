import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith("image/")) {
    const err = new Error("Only image files are allowed!");
    err.code = "LIMIT_UNEXPECTED_FILE";
    return cb(err, false);
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 1024 * 1024 * 20, // 20 MB per file
    files: 13, // Maximum 13 files (image1 to image13)
    fieldSize: 1024 * 1024 * 50, // 50 MB for field size
  },
});

export default upload;

import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import "express-async-errors";
import dotenv from "dotenv";
dotenv.config({ silent: true });
import express from "express";
const app = express();
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import topicRouter from "./routers/topicTestRouter.js";
import sectionalRouterTest from "./routers/sectionalRouter.js";
import adminRouter from "./routers/adminRouter.js";
import studentRouter from "./routers/studentsRouter.js";
import errorHandlerMiddleware from "./middlewares/errorhandlerMiddleware.js";

// cookie middleware
app.use(cookieParser());
// Middleware
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
// app.use("/uploads", express.static(path.join("uploads")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes)
app.use("/api/v1/topic-test", topicRouter);
app.use("/api/v1/sectional-test", sectionalRouterTest);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/student", studentRouter);

// Serve static files from React build
app.use(express.static(path.join(__dirname, "public")));

// Catch-all handler for React Router
app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "public", "index.html"));
});
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 5000;
try {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(port, () => {
    console.log(`server is listening on port ${port} ...`);
  });
} catch (error) {
  console.log(error);
  process.exit(1);
}

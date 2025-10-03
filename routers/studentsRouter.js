import { Router } from "express";
const router = Router();
import {
  studentRegister,
  studentLogon,
  forgotPassword,
  resetPassword,
  currentStudent,
  logoutUser,
  submitExam,
  latestResult,
  resultMetrics, // [edit] add
  getExamResult,
  clearResults,
} from "../controllers/studentsController.js";

router.post("/register", studentRegister);
router.post("/login", studentLogon);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.get("/current-user", currentStudent);
router.get("/logout", logoutUser);
router.post("/submit-exam", submitExam);
router.get("/latest-result", latestResult);
router.get("/result-metrics", resultMetrics); // [edit] add
router.get("/exam-result", getExamResult);
router.delete("/clear-results", clearResults);

export default router;

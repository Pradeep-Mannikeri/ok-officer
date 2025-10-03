import { Router } from "express";
const router = Router();
import {
  adminRegister,
  adminLogin,
  adminLogout,
  currentAdmin,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  createAdmin,
} from "../controllers/adminControllers.js";

router.post("/", adminRegister);
router.post("/login", adminLogin);
router.get("/current-admin", currentAdmin);
router.get("/all-students", getAllStudents);
router.get("/student-info/:id", getStudentById);
router.get("/admin-logout", adminLogout);
router.patch("/edit-student/:id", updateStudent);
router.delete("/delete-student/:id", deleteStudent);
router.post("/add-admin", createAdmin);

export default router;

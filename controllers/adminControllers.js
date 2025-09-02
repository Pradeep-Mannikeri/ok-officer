import Admin from "../models/adminSchema.js";
import { hashPassword, comparePassword } from "../utils/passwordUtils.js";
import { createJWT, verifyJWT } from "../utils/tokenUtils.js";
import { StatusCodes } from "http-status-codes";
import User from "../models/studentSchema.js";

// Admin Register
export const adminRegister = async (req, res) => {
  const { userName, email, password, role } = req.body;
  const hashedPassword = await hashPassword(password);
  const admin = await Admin.create({
    userName,
    email,
    password: hashedPassword,
    role,
  });
  res
    .status(StatusCodes.CREATED)
    .json({ admin, msg: "Registration Successful" });
};

// Admin Login
export const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "Invalid email or password" });
  }
  const isMatch = await comparePassword(password, admin.password);
  if (!isMatch) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "Invalid email or password" });
  }
  const token = createJWT({
    adminId: admin._id,
    username: admin.userName,
    role: admin.role,
  });

  const oneDate = 1000 * 60 * 60 * 24; // 1 day in milliseconds
  res.cookie("token", token, {
    httpOnly: true,
    expires: new Date(Date.now() + oneDate),
    secure: process.env.NODE_ENV === "production", // Set to true in production
  });

  res
    .status(StatusCodes.OK)
    .json({ msg: "Login successful", token, role: admin.role });
};

// Get Current Admin
export const currentAdmin = async (req, res) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });
  }

  try {
    const payload = verifyJWT(token);
    const admin = await Admin.findById(payload.adminId).select("-password");
    if (!admin) {
      return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Admin not found" });
    }
    return res.json({ userName: admin.userName, role: admin.role });
  } catch {
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Invalid token" });
  }
};

// Admin Logout
export const adminLogout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict", // or "lax" if you used that in login
  });
  res.status(StatusCodes.OK).json({ msg: "Admin logout successful" });
};

// Get All Student Data
export const getAllStudents = async (req, res) => {
  const students = await User.find({});
  res.status(200).json({ students });
};

// Get Single Student By Id
export const getStudentById = async (req, res) => {
  const student = await User.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ msg: "Student not found" });
  }
  res.status(200).json({ student });
};

// Edit / Update Student

export const updateStudent = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  // Optionally: hash password if it's being updated
  if (updateData.password) {
    const { hashPassword } = await import("../utils/passwordUtils.js");
    updateData.password = await hashPassword(updateData.password);
  }

  const updatedStudent = await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!updatedStudent) {
    return res.status(404).json({ msg: "Student not found" });
  }

  res
    .status(200)
    .json({ student: updatedStudent, msg: "Student updated successfully" });
};

// Delete Student
export const deleteStudent = async (req, res) => {
  const { id } = req.params;

  const deletedStudent = await User.findByIdAndDelete(id);

  if (!deletedStudent) {
    return res.status(404).json({ msg: "Student not found" });
  }

  res.status(200).json({
    msg: "Student deleted successfully",
    deletedStudent: {
      userName: deletedStudent.userName,
      studentId: deletedStudent.studentId,
    },
  });
};

//  Add Admin
export const createAdmin = async (req, res) => {
  const { userName, email, password } = req.body;
  if (!userName || !email || !password) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "All fields are required" });
  }

  // Check if any admin exists
  const adminCount = await Admin.countDocuments();

  // First admin is superadmin, others are admin
  const role = adminCount === 0 ? "superadmin" : "admin";

  const hashedPassword = await hashPassword(password);
  try {
    const admin = await Admin.create({
      userName,
      email,
      password: hashedPassword,
      role,
    });
    res
      .status(StatusCodes.CREATED)
      .json({ admin, msg: `admin is created successfully` });
  } catch (err) {
    res.status(StatusCodes.BAD_REQUEST).json({ msg: err.message });
  }
};

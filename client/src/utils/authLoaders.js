import customFetch from "./customFetch";
import { redirect } from "react-router-dom";

// Student Authentication Loader
export const studentAuthLoader = async () => {
  try {
    const { data } = await customFetch.get("/student/current-user");
    return { userName: data.userName || "Student" };
  } catch (error) {
    // If authentication fails, redirect to login
    return redirect("/login");
  }
};

// Admin Authentication Loader
export const adminAuthLoader = async () => {
  try {
    // Check if admin token exists and is valid
    const response = await customFetch.get("/admin/current-admin");
    return response.data;
  } catch (error) {
    // If authentication fails, redirect to admin login
    return redirect("/login/admin-login");
  }
};

// Combined Student Dashboard Loader with Auth
export const protectedStudentDashboardLoader = async () => {
  try {
    const { data } = await customFetch.get("/student/current-user");
    return { userName: data.userName || "Student" };
  } catch (error) {
    return redirect("/login");
  }
};
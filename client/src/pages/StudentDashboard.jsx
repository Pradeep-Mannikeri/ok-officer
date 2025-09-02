import React from "react";
import { UserSection, Footer, DashboardNavbar } from "../components";
import { Outlet, useLoaderData } from "react-router-dom";
import customFetch from "../utils/customFetch";

export const StudentDashboardLoader = async () => {
  try {
    const { data } = await customFetch.get("/student/current-user");
    return { userName: data.userName || "Student" };
  } catch {
    return { userName: "Student" };
  }
};

const StudentDashboard = () => {
  const { userName } = useLoaderData();
  return (
    <div>
      <UserSection userName={userName} />
      <DashboardNavbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default StudentDashboard;

import React, { useState, createContext, useContext, useEffect } from "react";
import { Outlet, redirect, useNavigate, useLocation } from "react-router-dom";
import Wrapper from "../assets/wrapper/AdminPage";
import { SmallSideBar, BidSidebar, AdminNavbar } from "../components";
import { DashboardContext } from "../components/DashboardContext";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";

const AdminPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSidebar, setShowSidebar] = useState(false);
  const [role, setRole] = useState(() => localStorage.getItem("role"));

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  const logoutUser = async () => {
    try {
      await customFetch.get("/admin/admin-logout");
      toast.success("Admin logout successful");
      navigate("/");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  useEffect(() => {
    const currentRole = localStorage.getItem("role");
    setRole(currentRole);

    const restrictedSlugs = ["all-student-list", "payed-students", "add-admin"];

    const path = location.pathname || "";
    const isRestricted = restrictedSlugs.some((slug) => path.includes(slug));

    if (currentRole !== "superadmin" && isRestricted) {
      navigate("/admin-dashboard", { replace: true });
    }
  }, [location.pathname, navigate]);

  return (
    <DashboardContext.Provider
      value={{
        showSidebar,
        toggleSidebar,
        logoutUser,
        role,
      }}
    >
      <Wrapper>
        <main className="dashboard">
          <SmallSideBar />
          <BidSidebar />
          <div>
            <AdminNavbar />
            <div className="dashboard-page">
              <Outlet />
            </div>
          </div>
        </main>
      </Wrapper>
      ;
    </DashboardContext.Provider>
  );
};

export default AdminPage;

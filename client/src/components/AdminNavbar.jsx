import React from "react";
import Wrapper from "../assets/wrapper/AdminNavbar";
import { FaAlignLeft } from "react-icons/fa6";
import img from "../assets/images/logo.png";
import { useDashboardContext } from "../components/DashboardContext";
// import LogoutContainer from "./LogoutContainer";

const AdminNavbar = () => {
  const { toggleSidebar, logoutUser } = useDashboardContext();
  return (
    <Wrapper>
      <div className="nav-center">
        <button type="button" className="toggle-btn" onClick={toggleSidebar}>
          <FaAlignLeft />
        </button>
        <div>
          <img src={img} alt="logo" width={163} className="logo" />
          <h4 className="logo-text">Dashboard</h4>
        </div>
        <div className="btn-container">
          <button type="button" className="btn logout-btn" onClick={logoutUser}>
            logout
          </button>
        </div>
      </div>
    </Wrapper>
  );
};

export default AdminNavbar;

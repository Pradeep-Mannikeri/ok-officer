import Wrapper from "../assets/wrapper/LoginButtonSetting";
import { Link, Outlet } from "react-router-dom";
import { RiAdminFill } from "react-icons/ri";
import { FaUserGraduate } from "react-icons/fa";

const LoginPage = () => {
  return (
    <>
      <Wrapper>
        <div className="button-container">
          <Link to="/login/admin-login" className="btn special-btn">
            <RiAdminFill /> <span className="text-span">Admin</span>
          </Link>
          <Link to="/login" className="btn special-btn std">
            <FaUserGraduate /> <span className="text-span">Student</span>
          </Link>
        </div>
        <Outlet />
      </Wrapper>
    </>
  );
};

export default LoginPage;

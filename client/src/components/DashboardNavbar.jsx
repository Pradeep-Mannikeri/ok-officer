import Wrapper from "../assets/wrapper/DashboardNavbar";
import logo from "../assets/images/logo.png";
import { Link, Form } from "react-router-dom";
import { TiHomeOutline } from "react-icons/ti";
import { redirect } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";

export const logoutAction = async () => {
  try {
    await customFetch.get("/student/logout");
    toast.success("Logged out");
  } catch {
    toast.error("Logout failed");
  }
  return redirect("/");
};

const DashboardNavbar = () => {
  return (
    <Wrapper>
      <nav>
        <div className="nav-container">
          <div className="logo-box">
            <img src={logo} alt="OK_OFFICER_LOGO" className="logo" />
          </div>
          <ul>
            <li>
              <Link to="/dashboard">
                <TiHomeOutline />
              </Link>
            </li>

            <Form method="post" action="logout">
              <button type="submit" className="btn">
                Logout
              </button>
            </Form>
          </ul>
        </div>
      </nav>
    </Wrapper>
  );
};

export default DashboardNavbar;

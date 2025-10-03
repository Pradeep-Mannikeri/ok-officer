import Wrapper from "../assets/wrapper/SmallSideBar";
import { FaTimes } from "react-icons/fa";
import { useDashboardContext } from "../components/DashboardContext";
import logo from "../assets/images/logo.png";
import NavLinks from "./NavLinks";

const SmallSideBar = () => {
  const { showSidebar, toggleSidebar } = useDashboardContext();
  return (
    <Wrapper>
      <div
        className={
          showSidebar ? "sidebar-container show-sidebar" : "sidebar-container"
        }
      >
        <div className="content">
          <button type="button" className="close-btn" onClick={toggleSidebar}>
            <FaTimes />
          </button>
          <header>
            <img src={logo} alt="logo-image" width={163} className="logo" />
          </header>
          <NavLinks toggleBar={toggleSidebar} />
        </div>
      </div>
    </Wrapper>
  );
};

export default SmallSideBar;

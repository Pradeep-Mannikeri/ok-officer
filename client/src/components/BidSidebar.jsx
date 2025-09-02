import Wrapper from "../assets/wrapper/BidSidebar";
import { useDashboardContext } from "../components/DashboardContext";
import logo from "../assets/images/logo.png";
import NavLinks from "./NavLinks";

const BidSidebar = () => {
  const { showSidebar, toggleSidebar } = useDashboardContext();
  return (
    <Wrapper>
      <div
        className={
          showSidebar ? "sidebar-container " : "sidebar-container show-sidebar"
        }
      >
        <div className="content">
          <header>
            <img src={logo} alt="logo-image" width={163} className="logo" />
          </header>
          <NavLinks isBigSidebar />
        </div>
      </div>
    </Wrapper>
  );
};

export default BidSidebar;

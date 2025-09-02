import links from "../utils/links";
import { NavLink } from "react-router-dom";
import { useDashboardContext } from "../components/DashboardContext";

const NavLinks = ({ isBigSidebar }) => {
  const { toggleSidebar, role } = useDashboardContext();

  const filteredLinks = links.filter((link) => {
    if (!role) return true;
    const restricted = ["all students", "payed", "create admin"];
    if (role !== "superadmin" && restricted.includes(link.text)) {
      return false;
    }
    return true;
  });

  return (
    <div className="nav-links">
      {filteredLinks.map((link) => {
        const { text, path, icon } = link;
        return (
          <NavLink
            to={path}
            key={text}
            className="nav-link"
            onClick={isBigSidebar ? null : toggleSidebar}
            end
          >
            <span className="icon">{icon}</span>
            {text}
          </NavLink>
        );
      })}
    </div>
  );
};

export default NavLinks;

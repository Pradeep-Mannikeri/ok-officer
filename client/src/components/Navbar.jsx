import { Link, Form, useRouteLoaderData } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Navbar = () => {
  const { isAuth, userName } = useRouteLoaderData("root") || {};

  return (
    <nav className="navbar-hero">
      <div className="nav-container">
        <div className="logo-box">
          <img src={logo} alt="OK_OFFICER_LOGO" className="logo" />
        </div>

        {isAuth ? (
          <Form method="post" action="/logout">
            <button type="submit" className="btn">
              Logout{userName ? ` (${userName})` : ""}
            </button>
          </Form>
        ) : (
          <Link to="/login" type="button" className="btn">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

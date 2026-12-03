import "./navbar.css";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link className="navlink" to="/">
            Home
          </Link>
        </li>

        <li>
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              isActive ? "navlink active" : "navlink"
            }
          >
            Posts
          </NavLink>
        </li>
      </ul>

      <NavLink
        to="/auth/sign-in"
        className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
      >
        Sign in
      </NavLink>
    </nav>
  );
};

export default Navbar;

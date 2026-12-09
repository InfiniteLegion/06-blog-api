import "./navbar.css";
import { Link, NavLink } from "react-router";
import ProfileDropdown from "./ProfileDropdown/ProfileDropdown.jsx";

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

      <ProfileDropdown />
    </nav>
  );
};

export default Navbar;

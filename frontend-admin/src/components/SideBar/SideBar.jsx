import "./sideBar.css";
import { Link, NavLink } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectIsAuth, selectRole } from "../../redux/authSlice.js";

const SideBar = () => {
  const isAuth = useSelector(selectIsAuth);
  const dispatch = useDispatch();
  const role = useSelector(selectRole);

  const logoutUser = () => {
    dispatch(logout());
  };

  return (
    <nav>
      <ul>
        <li>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? "navlink active" : "navlink"
            }
          >
            Profile
          </NavLink>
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

        <li>
          <NavLink
            to="/comments"
            className={({ isActive }) =>
              isActive ? "navlink active" : "navlink"
            }
          >
            Comments
          </NavLink>
        </li>

        {role === "ADMIN" && (
          <li>
            <NavLink
              to="/users"
              className={({ isActive }) =>
                isActive ? "navlink active" : "navlink"
              }
            >
              Users
            </NavLink>
          </li>
        )}
      </ul>

      {isAuth && (
        <ul>
          <li>
            <p onClick={logoutUser} className="navlink">
              Log out
            </p>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default SideBar;

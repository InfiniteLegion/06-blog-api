import "./sideBar.css";
import { NavLink } from "react-router";
import IconModule from "@mdi/react";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectIsAuth, selectRole } from "../../redux/authSlice.js";
import {
  mdiAccount,
  mdiAccountGroup,
  mdiClose,
  mdiComment,
  mdiListBox,
  mdiLogout,
  mdiPlayBoxOutline,
  mdiPost,
} from "@mdi/js";
import { useState } from "react";

const SideBar = () => {
  const isAuth = useSelector(selectIsAuth);
  const dispatch = useDispatch();
  const role = useSelector(selectRole);
  const Icon = IconModule.default;
  const [isHidden, setIsHidden] = useState(false);

  const logoutUser = () => {
    dispatch(logout());
  };

  const handleHideMenu = () => {
    setIsHidden((prev) => !prev);
  };

  return (
    <nav className={isHidden ? "hidden" : "not-hidden"}>
      <ul>
        <li>
          <Icon
            size={1}
            path={isHidden ? mdiPlayBoxOutline : mdiClose}
            className="nav-icon"
            onClick={handleHideMenu}
            title={isHidden ? "Show menu" : "Hide menu"}
          />
        </li>

        <li>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? "navlink active" : "navlink"
            }
          >
            <Icon
              size={1}
              path={mdiAccount}
              className="nav-icon"
              title={isHidden && "Profile"}
            />

            {!isHidden && <span className="nav-text">Profile</span>}
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              isActive ? "navlink active" : "navlink"
            }
          >
            <Icon
              size={1}
              path={mdiPost}
              className="nav-icon"
              title={isHidden && "Posts"}
            />

            {!isHidden && <span className="nav-text">Posts</span>}
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/comments"
            className={({ isActive }) =>
              isActive ? "navlink active" : "navlink"
            }
          >
            <Icon
              size={1}
              path={mdiComment}
              className="nav-icon"
              title={isHidden && "Comments"}
            />

            {!isHidden && <span className="nav-text">Comments</span>}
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
              <Icon size={1} path={mdiAccountGroup} className="nav-icon" />

              {!isHidden && <span className="nav-text">Users</span>}
            </NavLink>
          </li>
        )}
      </ul>

      {isAuth && (
        <ul>
          <li>
            <p onClick={logoutUser} className="navlink">
              <Icon
                path={mdiLogout}
                size={1}
                className="nav-icon"
                title={isHidden && "Log out"}
              />

              {!isHidden && <span className="nav-text">Log out</span>}
            </p>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default SideBar;

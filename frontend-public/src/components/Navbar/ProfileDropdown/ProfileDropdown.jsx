import IconModule from "@mdi/react";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectIsAuth } from "../../../redux/authSlice.js";
import { mdiAccountBoxOutline } from "@mdi/js";
import "./profileDropdown.css";
import UserLoggedIn from "./UserLoggedIn.jsx";
import UserNotLoggedIn from "./UserNotLoggedIn.jsx";

const ProfileDropdown = () => {
  const Icon = IconModule.default;
  const dispatch = useDispatch();
  const isAuth = useSelector(selectIsAuth);

  const logoutUser = () => {
    dispatch(logout());
  };

  return (
    <div className="has-dropdown">
      <span className="nav-span">
        <Icon path={mdiAccountBoxOutline} size={1.2} />
      </span>

      {isAuth ? <UserLoggedIn logoutUser={logoutUser} /> : <UserNotLoggedIn />}
    </div>
  );
};

export default ProfileDropdown;

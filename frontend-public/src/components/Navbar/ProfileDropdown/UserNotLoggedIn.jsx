import { Link } from "react-router";
import "./profileDropdown.css";

const UserNotLoggedIn = () => {
  return (
    <ul className="dropdown" onClick={() => document.activeElement?.blur()}>
      <li>
        <Link to="/auth/sign-in">Sign in</Link>
      </li>
    </ul>
  );
};

export default UserNotLoggedIn;

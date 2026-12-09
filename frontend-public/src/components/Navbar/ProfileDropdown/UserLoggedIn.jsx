import "./profileDropdown.css";

const UserLoggedIn = ({ logoutUser }) => {
  return (
    <ul className="dropdown">
      <li>
        <p onClick={logoutUser}>Log out</p>
      </li>
    </ul>
  );
};

export default UserLoggedIn;

import { useDispatch, useSelector } from "react-redux";
import { logout, selectIsAuth, selectUsername } from "../../redux/authSlice.js";

const Home = () => {
  const username = useSelector(selectUsername);

  return (
    <main>
      <h1>Home</h1>

      <p>Hello, {username ? username : "Guest"}</p>
    </main>
  );
};

export default Home;

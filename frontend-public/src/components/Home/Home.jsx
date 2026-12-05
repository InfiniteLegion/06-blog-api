import { useDispatch, useSelector } from "react-redux";
import { logout, selectIsAuth, selectUsername } from "../../redux/authSlice.js";

const Home = () => {
  const dispatch = useDispatch();
  const isAuth = useSelector(selectIsAuth);
  const username = useSelector(selectUsername);

  return (
    <main>
      <h1>Home</h1>

      <p>Hello, {username ? username : "Guest"}</p>

      {isAuth && <button onClick={() => dispatch(logout())}>Log out</button>}
    </main>
  );
};

export default Home;

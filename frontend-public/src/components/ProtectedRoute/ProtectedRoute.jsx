import { useSelector } from "react-redux";
import { selectIsAuth } from "../../redux/authSlice.js";
import { Navigate, Outlet, useLocation } from "react-router";

const ProtectedRoute = () => {
  const isAuth = useSelector(selectIsAuth);
  const location = useLocation();

  if (!isAuth) {
    return <Navigate to="/auth/sign-in" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

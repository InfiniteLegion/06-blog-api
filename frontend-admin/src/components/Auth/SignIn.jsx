import "./auth.css";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import {
  login,
  selectAuthError,
  selectAuthStatus,
  selectIsAuth,
} from "../../redux/authSlice.js";

const SignIn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    login: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const isLoading = status === "loading";
  const isAuth = useSelector(selectIsAuth);
  const location = useLocation();
  const from = location.state?.from?.pathname || "/profile";

  if (isAuth) return <Navigate to={from} replace />;

  const handleChangeForm = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(login(form)).unwrap();
      navigate(from, { replace: true });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main>
      <div className="form-wrapper">
        <h1 className="form-header">Sign in</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-inputs">
            <div className="input-block">
              <label htmlFor="login" className="form-label">
                Login
              </label>

              <input
                type="text"
                className="input-field"
                name="login"
                id="login"
                placeholder="Enter email or username"
                value={form.login}
                onChange={handleChangeForm}
                required
              />
            </div>

            <div className="input-block">
              <label htmlFor="password" className="form-label">
                Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                className="input-field"
                name="password"
                id="password"
                value={form.password}
                onChange={handleChangeForm}
                required
              />
            </div>
          </div>

          <div className="input-block-check">
            <input
              type="checkbox"
              id="show-password"
              onChange={handleShowPassword}
            />

            <label htmlFor="show-password" className="form-label">
              Show password
            </label>
          </div>

          <p className={error ? "error" : "hidden error"}>{error}</p>

          <button type="submit" className="btn-submit" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default SignIn;

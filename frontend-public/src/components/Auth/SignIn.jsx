import "./auth.css";
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import {
  login,
  selectAuthError,
  selectAuthStatus,
  selectIsAuth,
} from "../../redux/authSlice.js";
import { useDispatch, useSelector } from "react-redux";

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
  const from = location.state?.from?.pathname || "/posts";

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
    } catch {}
  };

  return (
    <main>
      <div className="form-wrapper">
        <h1 className="form-header">Sign in</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-inputs">
            <div className="input-block">
              <label className="form-label" htmlFor="login">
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
                placeholder="Input password"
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

          <button className="btn-submit" type="submit" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="auth-extra">
          Don't have account?
          <Link to="/auth/sign-up">Create</Link>
        </p>
      </div>
    </main>
  );
};

export default SignIn;

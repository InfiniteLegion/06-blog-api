import "./auth.css";
import { useState } from "react";
import { Link } from "react-router";

const SignIn = () => {
  const [form, setForm] = useState({
    login: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChangeForm = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <main>
      <div className="form-wrapper">
        <h1 className="form-header">Sign in</h1>

        <form action="">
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

          <p className="hidden error">{error}</p>

          <button className="btn-submit" type="submit">
            Sign in
          </button>
        </form>

        <p className="extra">
          Don't have account?
          <Link to="/auth/sign-up">Create</Link>
        </p>
      </div>
    </main>
  );
};

export default SignIn;

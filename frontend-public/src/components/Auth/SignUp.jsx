import { useState } from "react";
import { Link } from "react-router";
import "./auth.css";

const SignUp = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [showError, setShowError] = useState(false);

  const handleChangeForm = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <main>
      <div className="form-wrapper">
        <h1 className="form-header">Sign up</h1>

        <form action="" method="post" onSubmit={handleSubmit}>
          <div className="form-inputs">
            <div className="input-block">
              <label htmlFor="username" className="form-label">
                Username
              </label>

              <input
                type="text"
                className="input-field"
                name="username"
                id="username"
                placeholder="Enter username"
                value={form.username}
                onChange={handleChangeForm}
                required
              />
            </div>

            <div className="input-block">
              <label htmlFor="email" className="form-label">
                Email
              </label>

              <input
                type="text"
                className="input-field"
                name="email"
                id="email"
                placeholder="Enter email"
                value={form.email}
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
                placeholder="Enter password"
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

          <p className={showError ? "error" : "hidden error"}>{error}</p>

          <button className="btn-submit" type="submit">
            Sign up
          </button>
        </form>

        <p className="extra">
          Already have account?
          <Link to="/auth/sign-in">Sign in</Link>
        </p>
      </div>
    </main>
  );
};

export default SignUp;

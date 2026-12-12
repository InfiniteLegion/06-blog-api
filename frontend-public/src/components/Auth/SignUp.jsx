import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "./auth.css";
import { registerUser } from "../../api/authAPI.js";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[@_-])[A-Za-z0-9@_-]{8,20}$/;

const validateForm = (values) => {
  const errors = {};

  if (!values.username.trim()) {
    errors.username = "Enter username";
  } else if (values.username.trim().length < 2) {
    errors.username = "Minimum 2 characters";
  }

  if (!values.email.trim()) {
    errors.email = "Enter email";
  } else if (
    !/^[A-za-z0-9._-]+@[A-Za-z]+\.[a-z]{2,3}$/.test(values.email.trim())
  ) {
    errors.email = "Invalid email";
  }

  if (!values.password.trim()) {
    errors.password = "Enter password";
  } else if (!passwordRegex.test(values.password.trim())) {
    errors.password =
      "Length 8-20 characters. Must contain at least 1 lower case, 1 upper case and 1 special symbol (@-_)";
  }

  return errors;
};

const SignUp = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [formErrors, setErrors] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChangeForm = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (formErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm(form);
    setErrors({
      username: "",
      email: "",
      password: "",
      ...validationErrors,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      await registerUser(form);
      navigate("/auth/sign-in");
    } catch (error) {
      setRequestError(
        error.response?.data?.message || "Network error. Try again later",
      );
    }
  };

  return (
    <main>
      <div className="form-wrapper">
        <h1 className="form-header">Sign up</h1>

        <form onSubmit={handleSubmit}>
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

              <p
                className={
                  formErrors.username !== "" ? "error" : "hidden error"
                }
              >
                {formErrors.username}
              </p>
            </div>

            <div className="input-block">
              <label htmlFor="email" className="form-label">
                Email
              </label>

              <input
                type="email"
                className="input-field"
                name="email"
                id="email"
                placeholder="Enter email"
                value={form.email}
                onChange={handleChangeForm}
                required
              />

              <p className={formErrors.email !== "" ? "error" : "hidden error"}>
                {formErrors.email}
              </p>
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

              <p
                className={
                  formErrors.password !== "" ? "error" : "hidden error"
                }
              >
                {formErrors.password}
              </p>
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

          <p className={requestError !== "" ? "error" : "hidden error"}>
            {requestError}
          </p>

          <button className="btn-submit" type="submit">
            Sign up
          </button>
        </form>

        <p className="auth-extra">
          Already have account?
          <Link to="/auth/sign-in">Sign in</Link>
        </p>
      </div>
    </main>
  );
};

export default SignUp;

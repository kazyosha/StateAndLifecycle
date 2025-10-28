import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function AppLogin() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    isRemember: false,
  });

  const [isValid, setIsValid] = useState(false);
  const navigate = useNavigate();

  const checkValidForm = (newForm) => {
    const { email, password } = newForm;
    const valid = email.trim() !== "" && password.trim() !== "";
    setIsValid(valid);
  };

  const handleChange = (e) => {
    const newForm = { ...form, [e.target.name]: e.target.value };
    setForm(newForm);
    checkValidForm(newForm);
  };

  const handleChangeCheckbox = () => {
    const newForm = { ...form, isRemember: !form.isRemember };
    setForm(newForm);
  };

  const handleSubmit = () => {
    if (isValid) {
      navigate("/home");
    } else {
      alert("Vui lòng nhập email và mật khẩu!");
    }
  };

  return (
    <div className="container d-flex align-items-center text-center">
      <div className="form-signin">
        <form>
          <img
            className="mb-4"
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Bootstrap_logo.svg/2560px-Bootstrap_logo.svg.png"
            alt="logo"
            width="72"
            height="57"
          />
          <h1 className="h3 mb-3 fw-normal">Please sign in</h1>

          <div className="form-floating">
            <input
              className="form-control email"
              type="email"
              name="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
            />
            <label>Email address</label>
          </div>

          <div className="form-floating">
            <input
              className="form-control password"
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
            <label>Password</label>
          </div>

          <div className="checkbox mb-3">
            <label>
              <input
                type="checkbox"
                checked={form.isRemember}
                onChange={handleChangeCheckbox}
              />{" "}
              Remember me
            </label>
          </div>

          <button
            className="w-100 btn btn-lg btn-primary"
            type="button"
            onClick={handleSubmit}
          >
            Sign in
          </button>

          <p className="mt-5 mb-3 text-muted">© 2017–2025</p>
        </form>
      </div>
    </div>
  );
}

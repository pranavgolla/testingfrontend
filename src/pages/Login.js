import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminContext } from "../context/AdminContext";
import "./styles.css"; // import CSS file

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "admin", // default role
  });
  const { setIsAuthenticated } = useAdminContext();
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Check auth status on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
      navigate(`/${formData.role}s`);
    } else {
      setIsAuthenticated(false);
    }
  }, [navigate, setIsAuthenticated, formData.role]);

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const endpoint =
        formData.role === "admin"
          ? "http://localhost:5000/api/admin/login"
          : "http://localhost:5000/api/student/login";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        setIsAuthenticated(true);
        localStorage.setItem(
          formData.role,
          JSON.stringify(data.admin || data.student)
        );
        navigate(formData.role === "admin" ? "/admins" : "/student");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Login</h2>

        <select
          className="login-select"
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="admin">Admin</option>
          <option value="student">Student</option>
        </select>

        <input
          className="login-input"
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className="login-input"
          name="password"
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button className="login-button" type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // ========================================
  // HANDLE INPUT CHANGES
  // ========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };


  // ========================================
  // HANDLE LOGIN
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate fields
    if (!formData.username || !formData.password) {
      setError(
        "Please enter your username and password."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Send login request
      const response = await api.post(
        "/auth/login",
        {
          username: formData.username,
          password: formData.password,
        }
      );

      // ========================================
      // SAVE LOGIN INFORMATION
      // ========================================

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );


      // ========================================
      // CHECK USER ROLE
      // ========================================

      const user = response.data.user;

      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/client/dashboard");
      }

    } catch (error) {
      console.error("Login error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to login. Please check your username and password."
      );

    } finally {
      setLoading(false);
    }
  };


  // ========================================
  // PAGE
  // ========================================

  return (
    <div className="auth-page">

      <div className="auth-container">


        {/* ================================= */}
        {/* BRAND */}
        {/* ================================= */}

        <div className="auth-brand">

          <div className="auth-logo">
            📦
          </div>

          <h1>
            Inventory
          </h1>

          <p>
            Management System
          </p>

        </div>


        {/* ================================= */}
        {/* LOGIN CARD */}
        {/* ================================= */}

        <div className="auth-card">


          {/* HEADER */}

          <div className="auth-header">

            <h2>
              Welcome back
            </h2>

            <p>
              Login to your account
            </p>

          </div>


          {/* ERROR */}

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}


          {/* ================================= */}
          {/* FORM */}
          {/* ================================= */}

          <form onSubmit={handleSubmit}>


            {/* USERNAME */}

            <div className="auth-field">

              <label htmlFor="username">
                Username
              </label>

              <input
                id="username"
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                autoComplete="username"
                disabled={loading}
              />

            </div>


            {/* PASSWORD */}

            <div className="auth-field">

              <label htmlFor="password">
                Password
              </label>

              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                disabled={loading}
              />

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >

              {loading
                ? "Logging in..."
                : "Login"}

            </button>

          </form>


          {/* ================================= */}
          {/* REGISTER */}
          {/* ================================= */}

          <div className="auth-footer">

            <span>
              Don't have an account?
            </span>

            <Link to="/register">
              Create an account
            </Link>

          </div>

        </div>


        {/* COPYRIGHT */}

        <p className="auth-copyright">
          Inventory Management System
        </p>

      </div>

    </div>
  );
}

export default Login;
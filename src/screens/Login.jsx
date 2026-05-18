import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import background from "../images/background.jpg";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // ✅ handle login with validation
  const handleLogin = (e) => {
    e.preventDefault();
    
    // Check if fields are empty
    if (!email.trim() && !password.trim()) {
      setErrorMessage("Please enter both email and password");
      setShowModal(true);
    } else if (!email.trim()) {
      setErrorMessage("Please enter your email address");
      setShowModal(true);
    } else if (!password.trim()) {
      setErrorMessage("Please enter your password");
      setShowModal(true);
    } else if (password.length < 8) {
      // ✅ Check password length
      setErrorMessage("Password must be at least 8 characters long");
      setShowModal(true);
    } else {
      // If both fields are filled and password is valid, proceed to dashboard
      navigate("/dashboard");
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setErrorMessage("");
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* Background Overlay */}
      <div className="bg-overlay"></div>

      <div className="login-box">
        {/* Header */}
        <div className="login-header">
          <div className="piscicare-logo-wrapper">
            <span className="pisci-logo">PISCI</span>
            <span className="care-logo">CARE</span>
          </div>
          <p className="login-subtitle">Smart Fish Farming System</p>
        </div>

        {/* Form */}
        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">📧</span>
              Email Address
            </label>
            <input
              type="email"
              className="input-field"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">🔒</span>
              Password
            </label>
            <input
              type="password"
              className="input-field"
              placeholder="Enter your password (min. 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {password && password.length < 8 && (
              <p className="password-hint">Password must be at least 8 characters</p>
            )}
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

            <Link to="/forgot-password" className="forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className="login-btn">
            <span className="btn-text">Login</span>
            <span className="btn-arrow">→</span>
          </button>

          <p className="signup-link">
            Don't have an account?{" "}
            <Link to="/Registration">Sign up now</Link>
          </p>
        </form>
      </div>

      {/* Error Modal */}
      {showModal && (
        <div className="error-modal-overlay">
          <div className="error-modal">
            <div className="error-modal-header">
              <h3>⚠️ Missing Information</h3>
              <button className="close-modal-btn" onClick={closeModal}>×</button>
            </div>
            <div className="error-modal-body">
              <p>{errorMessage}</p>
            </div>
            <div className="error-modal-footer">
              <button className="ok-btn" onClick={closeModal}>OK</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
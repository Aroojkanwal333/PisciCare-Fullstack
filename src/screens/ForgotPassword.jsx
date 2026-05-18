import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle password reset logic here
    console.log("Password reset requested for:", email);
    setSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="forgot-container">

      {/* Background Overlay */}
      <div className="bg-overlay"></div>

      {/* Form Card */}
      <div className="forgot-box">
        
        {/* PisciCare Logo Header */}
        <div className="forgot-header">
          <div className="piscicare-logo-wrapper">
            <span className="pisci-logo">PISCI</span>
            <span className="care-logo">CARE</span>
          </div>
          <p className="forgot-subtitle">Smart Fish Farming System</p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="success-message">
            <p>✓ Password reset link sent to your email!</p>
          </div>
        )}

        {/* Forgot Password Form */}
        <form className="forgot-form" onSubmit={handleSubmit}>
          <h2 className="forgot-title">Reset Your Password</h2>
          
          <p className="instruction-text">
            Enter your email address below and we'll send you a link to reset your password.
          </p>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">📧</span>
              Email Address
            </label>
            <input 
              type="email" 
              className="input-field" 
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="reset-btn">
            <span className="btn-text">Send Reset Link</span>
          </button>

          <div className="forgot-links">
            <Link to="/login" className="back-link">
              ← Back to Login
            </Link>
           <Link to="/Registration" className="register-link">
              Don't have an account? Sign up
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
};

export default ForgotPassword;
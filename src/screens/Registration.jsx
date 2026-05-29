import React, { useState } from "react";
import "./Registration.css";
import background from "../images/background.jpg";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    cnic: '',
    phone: '',
    email: '',
    city: '',
    province: '',
    address: '',
    farmName: '',
    farmSize: '',
    numberOfPonds: '',
    experience: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Frontend validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://localhost:3002/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Registration failed');
        return;
      }

      setSuccess(`Account created! Your Farmer ID is ${data.farmerId}. Redirecting to login...`);
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {
      setError('Cannot connect to server. Make sure backend is running on port 3002.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container" style={{ backgroundImage: `url(${background})` }}>
      <div className="bg-overlay"></div>

      <div className="Reg-box">
        <h1 className="register-title">Register</h1>

        {/* Error Message */}
        {error && (
          <div style={{
            background: '#fee2e2',
            border: '1px solid #ef4444',
            color: '#dc2626',
            padding: '10px 16px',
            borderRadius: '8px',
            marginBottom: '16px',
            textAlign: 'center',
            fontWeight: '500'
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div style={{
            background: '#dcfce7',
            border: '1px solid #22c55e',
            color: '#16a34a',
            padding: '10px 16px',
            borderRadius: '8px',
            marginBottom: '16px',
            textAlign: 'center',
            fontWeight: '500'
          }}>
            ✅ {success}
          </div>
        )}

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="left-section">
            <h3 className="title">Personal Information:</h3>

            <div className="input-group">
              <input
                type="text"
                name="fullName"
                required
                placeholder=" "
                value={formData.fullName}
                onChange={handleChange}
              />
              <label>Full Name</label>
            </div>

            <div className="input-group">
              <input
                type="text"
                name="cnic"
                required
                placeholder=" "
                value={formData.cnic}
                onChange={handleChange}
              />
              <label>CNIC</label>
            </div>

            <h3 className="title">Register:</h3>

            <div className="input-group">
              <input
                type="text"
                name="phone"
                required
                placeholder=" "
                value={formData.phone}
                onChange={handleChange}
              />
              <label>Mobile Number</label>
            </div>

            <div className="input-group">
              <input
                type="email"
                name="email"
                required
                placeholder=" "
                value={formData.email}
                onChange={handleChange}
              />
              <label>Email</label>
            </div>

            <h3 className="title">Address:</h3>

            <div className="input-group">
              <input
                type="text"
                name="city"
                required
                placeholder=" "
                value={formData.city}
                onChange={handleChange}
              />
              <label>City</label>
            </div>

            <div className="input-group">
              <input
                type="text"
                name="province"
                required
                placeholder=" "
                value={formData.province}
                onChange={handleChange}
              />
              <label>Province</label>
            </div>

            <div className="input-group">
              <textarea
                className="address-box"
                name="address"
                placeholder=" "
                required
                value={formData.address}
                onChange={handleChange}
                onInput={(e) => {
                  e.target.style.height = "auto";
                  e.target.style.height = e.target.scrollHeight + "px";
                }}
              ></textarea>
              <label>Complete Address</label>
            </div>
          </div>

          <div className="right-section">
            <h3 className="title">Farm Information:</h3>

            <div className="input-group">
              <input
                type="text"
                name="farmName"
                required
                placeholder=" "
                value={formData.farmName}
                onChange={handleChange}
              />
              <label>Farm Name</label>
            </div>

            <div className="input-group">
              <input
                type="text"
                name="farmSize"
                required
                placeholder=" "
                value={formData.farmSize}
                onChange={handleChange}
              />
              <label>Farm Size</label>
            </div>

            <div className="input-group">
              <input
                type="number"
                name="numberOfPonds"
                required
                placeholder=" "
                value={formData.numberOfPonds}
                onChange={handleChange}
              />
              <label>Number of Ponds</label>
            </div>

            <div className="input-group">
              <input
                type="text"
                name="experience"
                required
                placeholder=" "
                value={formData.experience}
                onChange={handleChange}
              />
              <label>Experience in Aqua Farming</label>
            </div>

            <h3 className="title">Set Password:</h3>

            <div className="input-group">
              <input
                type="password"
                name="password"
                required
                placeholder=" "
                value={formData.password}
                onChange={handleChange}
              />
              <label>Enter Password</label>
            </div>

            <div className="input-group">
              <input
                type="password"
                name="confirmPassword"
                required
                placeholder=" "
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <label>Confirm Password</label>
            </div>
          </div>

          {/* Button inside form so onSubmit works */}
          <div className="button-wrapper" style={{ width: '100%' }}>
            <button
              type="submit"
              className="register-btn"
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
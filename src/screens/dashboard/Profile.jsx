import React, { useState } from 'react';
import './Profile.css';
import { FaUser, FaMapMarkerAlt, FaPhone, FaEnvelope, FaSave } from 'react-icons/fa';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "John Aquafarm",
    email: "john@example.com",
    phone: "+1 234 567 8900",
    address: "123 Aqua Farm Rd, Fisheries City",
    farmName: "Blue Waters Aquaculture",
    farmSize: "2 hectares",
    experience: "5 years",
    licenseNumber: "AQUA-2023-001"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="profile-management">
      <div className="profile-header dashboard-card">
        <div className="profile-intro">
          <div className="profile-avatar">
            <FaUser />
          </div>
          <div className="profile-info">
            <h2>{formData.name}</h2>
            <p className="profile-role">Aquaculture Farm Manager</p>
            <p className="profile-farm">{formData.farmName}</p>
          </div>
        </div>
        
        <button 
          className="dashboard-btn"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Cancel Editing" : "Edit Profile"}
        </button>
      </div>

      <div className="profile-content">
        <div className="profile-form dashboard-card">
          <h3><FaUser /> Personal Information</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <h4>Basic Details</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="dashboard-input"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-with-icon">
                    <FaEnvelope className="input-icon" />
                    <input
                      type="email"
                      name="email"
                      className="dashboard-input"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <div className="input-with-icon">
                    <FaPhone className="input-icon" />
                    <input
                      type="tel"
                      name="phone"
                      className="dashboard-input"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Farm License Number</label>
                  <input
                    type="text"
                    name="licenseNumber"
                    className="dashboard-input"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h4>Farm Information</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Farm Name</label>
                  <input
                    type="text"
                    name="farmName"
                    className="dashboard-input"
                    value={formData.farmName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="form-group">
                  <label>Farm Size</label>
                  <input
                    type="text"
                    name="farmSize"
                    className="dashboard-input"
                    value={formData.farmSize}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Experience in Aquaculture</label>
                <input
                  type="text"
                  name="experience"
                  className="dashboard-input"
                  value={formData.experience}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              
              <div className="form-group">
                <label>Farm Address</label>
                <div className="input-with-icon">
                  <FaMapMarkerAlt className="input-icon" />
                  <textarea
                    name="address"
                    className="dashboard-input"
                    value={formData.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                    rows="3"
                  />
                </div>
              </div>
            </div>

            {isEditing && (
              <div className="form-actions">
                <button type="submit" className="dashboard-btn">
                  <FaSave /> Save Changes
                </button>
              </div>
            )}
          </form>
        </div>

        <div className="profile-stats dashboard-card">
          <h3>Farm Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">4</div>
              <div className="stat-label">Active Ponds</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">4</div>
              <div className="stat-label">Fish Species</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">Good</div>
              <div className="stat-label">Survival Rate</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">5 yrs</div>
              <div className="stat-label">Experience</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
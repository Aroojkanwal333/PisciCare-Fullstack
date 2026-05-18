import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LogoutModal from '../components/LogoutModal'; 
import './Sidebar.css';
import { FaTachometerAlt, FaWater, FaUser, FaFish, 
  FaQrcode, FaChartBar, FaHome, FaSignOutAlt, FaUtensils, FaRobot
} from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  const menuItems = [
    { id: "overview", path: "/dashboard", label: "Overview", icon: <FaTachometerAlt /> },
    { id: "water-quality", path: "/dashboard/water-quality", label: "Water Quality", icon: <FaWater /> },
    { id: "pond-management", path: "/dashboard/pond-management", label: "Pond Management", icon: <FaWater /> },
    { id: "disease-detection", path: "/dashboard/disease-detection", label: "Disease Detection", icon: <FaFish /> },
    { id: "feed-auth", path: "/dashboard/feed-auth", label: "Feed Auth", icon: <FaQrcode /> },
    { id: "feeding-assistance", path: "/dashboard/feeding-assistance", label: 'Feeding Assistance', icon: <FaUtensils />, }, 
    { id: "ai-assistant", path: "/dashboard/ai-assistant", label: "AI Assistant", icon: <FaRobot /> },
    { id: "reports", path: "/dashboard/reports", label: "Reports", icon: <FaChartBar /> },
    { id: "profile", path: "/dashboard/profile", label: "Profile", icon: <FaUser /> },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogoutConfirm = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/login";
  };

  return (
    <>
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span className="pisci">PISCI</span>
            <span className="care">CARE</span>
          </div>
          <p className="sidebar-tagline">Smart Aquaculture</p>
        </div>

        <div className="sidebar-menu">
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`menu-item ${isActive(item.path) ? "active" : ""}`}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="sidebar-footer">
          <Link to="/" className="home-btn">
            <FaHome className="btn-icon" />
            <span>Back to Home</span>
          </Link>
          
          <button className="logout-btn" onClick={() => setShowLogoutModal(true)}>
            <FaSignOutAlt className="btn-icon" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <LogoutModal 
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogoutConfirm}
      />
    </>
  );
};

export default Sidebar;
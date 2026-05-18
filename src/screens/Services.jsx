import React from "react";
import "./Services.css";
import background from "../images/background.jpg";
import { 
  FaWater, FaBell, FaRobot, FaFish, 
  FaChartLine, FaTint, FaCloud, FaFileAlt 
} from "react-icons/fa";


const Services = () => {
  return (
    <div className="services-container" style={{ backgroundImage: `url(${background})` }}>

     

      <div className="bg-overlay"></div>

      <div className="services-box">

        {/* Logo Header */}
        <div className="services-header">
          <div className="piscicare-logo-wrapper">
            <span className="pisci-logo">PISCI</span>
            <span className="care-logo">CARE</span>
          </div>
          <p className="services-subtitle">Smart Fish Farming System</p>
        </div>

        <div className="services-grid">

          <div className="service-card">
            <FaWater className="service-icon" />
            <h3>Water Quality Monitoring</h3>
            <p>Tracks key water parameters for healthy fish.</p>
          </div>

          <div className="service-card">
            <FaBell className="service-icon" />
            <h3>Real-Time Alerts & Notifications</h3>
            <p>Instant alerts for unsafe water conditions.</p>
          </div>

          <div className="service-card">
            <FaRobot className="service-icon" />
            <h3>AI-Based Disease Prediction</h3>
            <p>AI analyzes uploaded fish images to detect diseases early.</p>
          </div>

          <div className="service-card">
            <FaFish className="service-icon" />
            <h3>Smart Feeding Automation</h3>
            <p>Prevents overfeeding and underfeeding.</p>
          </div>

          <div className="service-card">
            <FaChartLine className="service-icon" />
            <h3>Growth & Health Analytics</h3>
            <p>Charts and reports for better monitoring.</p>
          </div>

          <div className="service-card">
            <FaTint className="service-icon" />
            <h3>Water Treatment Guidance</h3>
            <p>Helps maintain clean, safe water.</p>
          </div>

          <div className="service-card">
            <FaCloud className="service-icon" />
            <h3>Remote Monitoring Dashboard</h3>
            <p>Monitor tanks from anywhere.</p>
          </div>

          <div className="service-card">
            <FaFileAlt className="service-icon" />
            <h3>Data Reports & Records</h3>
            <p>Monthly and weekly reports.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Services;
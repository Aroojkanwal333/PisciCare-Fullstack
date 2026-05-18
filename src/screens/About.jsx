import React from "react";
import "./About.css";
import background from "../images/background.jpg";

const About = () => {
  return (
    <div className="about-container" style={{ backgroundImage: `url(${background})` }}>

      {/* White Overlay */}
      <div className="bg-overlay"></div>

      {/* About Box */}
      <div className="about-box">

      {/* PisciCare Logo Header - Same as Login */}
        <div className="services-header">
          <div className="piscicare-logo-wrapper">
            <span className="pisci-logo">PISCI</span>
            <span className="care-logo">CARE</span>
          </div>
          <p className="services-subtitle">Smart Fish Farming System</p>
        </div>


        <p className="about-text">
          PisciCare gives you complete control over your aquaculture operation.
          Through integrated sensors and intelligent analytics, we help you
          monitor pH levels, turbidity, urea, protein levels,
          and prevent overfeeding while enabling early disease detection and
          species specific management all from your personalized dashboard
          where you receive real-time alerts and actionable.
        </p>

      </div>
    </div>
  );
};

export default About;
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../images/logo.jpg";
import "./Navbar.css";
import $ from "jquery";

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Navbar scroll effect
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
        if (isScrolled) {
          $(".navbar-container").addClass("scrolled");
        } else {
          $(".navbar-container").removeClass("scrolled");
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Initial animation
    $(".navbar-container").hide().fadeIn(1000);
    
    $(".nav-links a.active").addClass("pulse");
    
    $(".logo-img").hover(
      function() {
        $(this).css({
          transform: "rotate(360deg) scale(1.1)"
        });
      },
      function() {
        $(this).css({
          transform: "rotate(0deg) scale(1)"
        });
      }
    );

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <div className={`navbar-container ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-wrapper">
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="PisciCare Logo" className="logo-img" />
          </Link>
          <div className="logo-text">
            <span className="brand-main">PISCI</span>
            <span className="brand-sub">CARE</span>
          </div>
        </div>

        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
          >
            <i className="nav-icon">🏠</i>
            <span>HOME</span>
          </Link>
          <Link 
            to="/About" 
            className={`nav-link ${location.pathname === "/About" ? "active" : ""}`}
          >
            <i className="nav-icon">ℹ️</i>
            <span>ABOUT</span>
          </Link>
          <Link 
            to="/Services" 
            className={`nav-link ${location.pathname === "/Services" ? "active" : ""}`}
          >
            <i className="nav-icon">⚙️</i>
            <span>SERVICES</span>
          </Link>
          <Link 
            to="/login" 
            className={`nav-link ${location.pathname === "/login" ? "active" : ""}`}
          >
            <i className="nav-icon">🔑</i>
            <span>LOGIN</span>
          </Link>
          <Link 
            to="/Registration" 
            className={`nav-link ${location.pathname === "/Registration" ? "active" : ""}`}
          >
            <i className="nav-icon">📝</i>
            <span>REGISTER</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
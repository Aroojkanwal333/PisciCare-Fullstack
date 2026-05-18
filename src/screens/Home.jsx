import React, { useEffect, useState } from "react";
import "./Home.css";
import $ from "jquery";
import background from "../images/background.jpg";
import Navbar from "../components/Navbar";
import PisciCare from "../components/PisciCare";

const Home = () => {
  const [highlightedWord, setHighlightedWord] = useState(0);
  const taglineWords = [
    "Revolutionizing",
    "Aquaculture",
    "with",
    "IoT",
    "and",
    "AI-based",
    "Monitoring"
  ];

  useEffect(() => {
    // Page entrance animation
    $(".home-container").css({ opacity: 0 }).animate({ opacity: 1 }, 800);
    
    // PisciCare animation
    $(".piscicare-container").css({
      opacity: 0,
      transform: "scale(0.9)"
    }).animate({
      opacity: 1,
      transform: "scale(1)"
    }, 1000);
    
    // Word highlighting effect
    let currentWord = 0;
    const wordInterval = setInterval(() => {
      setHighlightedWord(currentWord);
      currentWord = (currentWord + 1) % taglineWords.length;
    }, 800);
    
    return () => {
      clearInterval(wordInterval);
    };
  }, []);

  return (
    <div className="home-container">
      {/* BACKGROUND IMAGE */}
      <img src={background} alt="Aquaculture Background" className="home-bg" />
      <div className="bg-overlay"></div>
      
      {/* TRANSPARENT NAVIGATION */}
      <Navbar />
      
      {/* MAIN CONTENT */}
      <div className="home-content">
        <div className="home-center">
          {/* PISCICARE LOGO */}
          <div className="piscicare-container">
            <PisciCare />
          </div>
          
          {/* TAGLINE WITH WORD HIGHLIGHTING */}
          <div className="tagline-container">
            <h1 className="tagline">
              {taglineWords.map((word, index) => (
                <span
                  key={index}
                  className={`tagline-word ${
                    index === highlightedWord ? "highlighted" : ""
                  }`}
                >
                  {word}
                  {index < taglineWords.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
          </div>
        </div>
      </div>
      
      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="footer-pisci">PISCI</span>
            <span className="footer-care">CARE</span>
          </div>
          <p className="footer-tagline">
          Transforming Fish Farming through Technology
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
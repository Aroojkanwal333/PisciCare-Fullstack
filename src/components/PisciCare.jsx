import React, { useEffect } from "react";
import "./PisciCare.css";
import $ from "jquery";

const PisciCare = () => {
  useEffect(() => {
    let rotation = 0;
    let animationId;
    
    const animateRotation = () => {
      rotation += 0.5; // Adjust speed here (0.5 degrees per frame)
      if (rotation >= 360) {
        rotation = 0;
      }
      
      $(".circular-svg").css('transform', `rotate(${rotation}deg)`);
      animationId = requestAnimationFrame(animateRotation);
    };
    
    // Start continuous rotation
    animationId = requestAnimationFrame(animateRotation);
    
    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="logo-container">
      <div className="circular-text-container">
        <svg viewBox="0 0 400 400" className="circular-svg">
          <defs>
            <path
              id="circularPath"
              d="M 200,200
                 m -130,0
                 a 130,130 0 1,1 260,0
                 a 130,130 0 1,1 -260,0"
              fill="transparent"
            />
          </defs>
          <text fill="#b9975a" fontSize="42" letterSpacing="4" fontWeight="700">
            <textPath href="#circularPath" startOffset="0%">
              • SMART FISH FARMING • IOT & AI SYSTEM • 
            </textPath>
          </text>
        </svg>
      </div>

      <div className="logo-text">
        <span className="pisci">PISCI</span>
        <span className="care">CARE</span>
      </div>
      
      <div className="logo-subtitle">
        Aquaculture Intelligence
      </div>
    </div>
  );
};

export default PisciCare;
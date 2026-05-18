// FeedingAssistance.jsx - Revised for manual feeding guidance
import React, { useState, useEffect } from 'react';
import './FeedingAssistance.css';
import { 
  FaFish, FaBell, FaCalendarAlt, FaClock,
  FaExclamationTriangle, FaCheckCircle, FaTimesCircle,
  FaHistory, FaSync, FaUtensils
} from 'react-icons/fa';

const FeedingAssistance = () => {
  const [selectedPond, setSelectedPond] = useState('1');
  const [currentStatus, setCurrentStatus] = useState(null);
  const [feedingSchedule, setFeedingSchedule] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [upcomingReminders, setUpcomingReminders] = useState([]);

  const ponds = [
    { id: 1, name: "Main Pond", species: "Silver Fish", lastFed: "Today 7:00 AM" },
    { id: 2, name: "Breeding Pond", species: "Rohu", lastFed: "Today 8:00 AM" },
    { id: 3, name: "Nursery Pond", species: "Mahseer", lastFed: "Yesterday 4:00 PM" },
    { id: 4, name: "Z Pond", species: "Sole", lastFed: "Yesterday 9:00 AM" }
  ];

  // Mock water quality data (would come from sensors)
  const pondConditions = {
    1: { temperature: 27, oxygen: 6.8, fishBehavior: "normal", weather: "sunny" },
    2: { temperature: 26, oxygen: 5.5, fishBehavior: "sluggish", weather: "cloudy" },
    3: { temperature: 25, oxygen: 7.2, fishBehavior: "active", weather: "rainy" },
    4: { temperature: 28, oxygen: 6.0, fishBehavior: "normal", weather: "sunny" }
  };

  // Species-specific guidance
  const speciesGuidance = {
    "Silver Fish": {
      feedingTimes: ["7:00 AM", "12:00 PM", "5:00 PM"],
      conditions: {
        highTemp: "Reduce feeding frequency in hot weather",
        lowTemp: "Feed less during cold mornings",
        rainy: "Skip feeding during heavy rain",
        active: "Fish active - normal feeding",
        sluggish: "Fish sluggish - reduce feed"
      }
    },
    "Rohu": {
      feedingTimes: ["8:00 AM", "4:00 PM"],
      conditions: {
        highTemp: "Feed early morning/late evening",
        lowTemp: "Reduce feed quantity",
        rainy: "Monitor appetite during rain",
        active: "Normal feeding schedule",
        sluggish: "Check water quality"
      }
    },
    "Mahseer": {
      feedingTimes: ["9:00 AM", "3:00 PM"],
      conditions: {
        highTemp: "Avoid midday feeding",
        lowTemp: "Feed in warmer afternoon",
        rainy: "Feed sheltered areas",
        active: "Bottom feeders active - normal feed",
        sluggish: "Check bottom oxygen levels"
      }
    },
    "Sole": {
      feedingTimes: ["10:00 AM", "6:00 PM"],
      conditions: {
        highTemp: "Evening feeding preferred",
        lowTemp: "Reduce feed quantity",
        rainy: "Feed normally",
        active: "Normal feeding",
        sluggish: "Monitor for disease"
      }
    }
  };

  const analyzeFeedingNeed = () => {
    const pond = ponds.find(p => p.id == selectedPond);
    const conditions = pondConditions[selectedPond];
    const guidance = speciesGuidance[pond.species];
    
    // Determine feeding recommendation
    let recommendation = "Maintain current feeding";
    let action = "normal";
    let reasons = [];

    // Analyze based on conditions
    if (conditions.temperature > 28) {
      recommendation = "Reduce feeding amount";
      action = "decrease";
      reasons.push("High temperature reduces metabolism");
    } else if (conditions.temperature < 22) {
      recommendation = "Slightly increase feeding";
      action = "increase";
      reasons.push("Fish metabolism slower in cool water");
    }

    if (conditions.oxygen < 6.0) {
      recommendation = "Reduce feeding frequency";
      action = "decrease";
      reasons.push("Low oxygen levels - fish stress");
    }

    if (conditions.fishBehavior === "sluggish") {
      recommendation = "Reduce feeding and observe";
      action = "decrease";
      reasons.push("Fish showing reduced appetite");
    } else if (conditions.fishBehavior === "active") {
      recommendation = "Normal feeding - fish active";
      action = "normal";
      reasons.push("Fish showing good appetite");
    }

    if (conditions.weather === "rainy") {
      recommendation = "Feed sheltered areas";
      action = "adjust";
      reasons.push("Rain affects feed distribution");
    }

    // Check if feeding is overdue
    const lastFed = pond.lastFed;
    const isOverdue = lastFed.includes("Yesterday");
    
    if (isOverdue) {
      recommendation = "Feed immediately - overdue";
      action = "urgent";
      reasons.push("Missed scheduled feeding");
    }

    setCurrentStatus({
      pond: pond.name,
      species: pond.species,
      recommendation,
      action,
      reasons,
      lastFed: pond.lastFed,
      conditions,
      guidance
    });

    // Generate alerts
    const newAlerts = [];
    if (conditions.oxygen < 5.5) {
      newAlerts.push({
        type: "critical",
        message: "CRITICAL: Low oxygen! Postpone feeding until aerated",
        icon: "🔴"
      });
    }
    if (isOverdue) {
      newAlerts.push({
        type: "warning",
        message: "Feeding overdue! Feed immediately",
        icon: "🟡"
      });
    }
    if (conditions.temperature > 30) {
      newAlerts.push({
        type: "warning",
        message: "Hot weather - Reduce feeding amount",
        icon: "🌡️"
      });
    }
    
    setAlerts(newAlerts);

    // Set up reminders
    const reminders = guidance.feedingTimes.map(time => ({
      time,
      pond: pond.name,
      status: getReminderStatus(time)
    }));
    setUpcomingReminders(reminders);
  };

  const getReminderStatus = (time) => {
    const now = new Date();
    const [hours, minutes] = time.split(':');
    const [h, m] = [parseInt(hours), parseInt(minutes.split(' ')[0])];
    const ampm = time.includes('AM') ? 'AM' : 'PM';
    
    const reminderTime = new Date();
    reminderTime.setHours(ampm === 'PM' && h !== 12 ? h + 12 : h === 12 && ampm === 'AM' ? 0 : h);
    reminderTime.setMinutes(m);
    
    if (now > reminderTime) return "missed";
    if ((reminderTime - now) < 1800000) return "upcoming"; // 30 minutes
    return "scheduled";
  };

  const markAsFed = () => {
    alert(`Marked ${ponds.find(p => p.id == selectedPond).name} as fed`);
    analyzeFeedingNeed(); // Refresh analysis
  };

  const skipFeeding = () => {
    alert(`Skipped feeding for ${ponds.find(p => p.id == selectedPond).name}`);
    analyzeFeedingNeed(); // Refresh analysis
  };

  useEffect(() => {
    analyzeFeedingNeed();
    
    // Set up interval to check for upcoming reminders
    const interval = setInterval(() => {
      analyzeFeedingNeed();
    }, 60000); // Check every minute
    
    return () => clearInterval(interval);
  }, [selectedPond]);

  return (
    <div className="feeding-assistance">
      <div className="feeding-header dashboard-card">
        <h2><FaUtensils /> Feeding Guidance System</h2>
        <p>Get feeding recommendations and reminders for manual feeding</p>
      </div>

      <div className="feeding-content">
        {/* Pond Selection & Current Status */}
        <div className="status-section dashboard-card">
          <div className="section-header">
            <h3><FaFish /> Select Pond for Guidance</h3>
            <select 
              className="dashboard-input pond-select"
              value={selectedPond}
              onChange={(e) => setSelectedPond(e.target.value)}
            >
              {ponds.map(pond => (
                <option key={pond.id} value={pond.id}>
                  {pond.name} - {pond.species}
                </option>
              ))}
            </select>
          </div>

          {currentStatus && (
            <div className="current-status">
              <div className="status-header">
                <div className="pond-info">
                  <h4>{currentStatus.pond}</h4>
                  <span className="species-tag">{currentStatus.species}</span>
                </div>
                <div className={`action-indicator ${currentStatus.action}`}>
                  {currentStatus.action === "increase" && "⬆️ Increase Feed"}
                  {currentStatus.action === "decrease" && "⬇️ Decrease Feed"}
                  {currentStatus.action === "normal" && "✅ Normal Feed"}
                  {currentStatus.action === "adjust" && "🔄 Adjust Feeding"}
                  {currentStatus.action === "urgent" && "🚨 Feed Immediately"}
                </div>
              </div>

              <div className="recommendation-box">
                <div className="rec-icon">
                  {currentStatus.action === "urgent" ? "🚨" : 
                   currentStatus.action === "increase" ? "⬆️" :
                   currentStatus.action === "decrease" ? "⬇️" : "✅"}
                </div>
                <div className="rec-content">
                  <h3>{currentStatus.recommendation}</h3>
                  <div className="reasons-list">
                    {currentStatus.reasons.map((reason, index) => (
                      <div key={index} className="reason-item">
                        <span className="reason-bullet">•</span>
                        {reason}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="condition-cards">
                <div className="condition-card">
                  <div className="condition-icon">🌡️</div>
                  <div className="condition-info">
                    <div className="condition-label">Temperature</div>
                    <div className="condition-value">{currentStatus.conditions.temperature}°C</div>
                  </div>
                </div>
                <div className="condition-card">
                  <div className="condition-icon">💧</div>
                  <div className="condition-info">
                    <div className="condition-label">Oxygen</div>
                    <div className="condition-value">{currentStatus.conditions.oxygen} mg/L</div>
                  </div>
                </div>
                <div className="condition-card">
                  <div className="condition-icon">🐟</div>
                  <div className="condition-info">
                    <div className="condition-label">Behavior</div>
                    <div className="condition-value">{currentStatus.conditions.fishBehavior}</div>
                  </div>
                </div>
                <div className="condition-card">
                  <div className="condition-icon">⛅</div>
                  <div className="condition-info">
                    <div className="condition-label">Weather</div>
                    <div className="condition-value">{currentStatus.conditions.weather}</div>
                  </div>
                </div>
              </div>

              <div className="action-buttons">
                <button className="btn-fed" onClick={markAsFed}>
                  <FaCheckCircle /> Mark as Fed
                </button>
                <button className="btn-skip" onClick={skipFeeding}>
                  <FaTimesCircle /> Skip Feeding
                </button>
                <button className="btn-refresh" onClick={analyzeFeedingNeed}>
                  <FaSync /> Refresh Analysis
                </button>
              </div>

              <div className="last-fed">
                <FaHistory /> Last fed: <strong>{currentStatus.lastFed}</strong>
              </div>
            </div>
          )}
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="alerts-section dashboard-card">
            <h3><FaExclamationTriangle /> Feeding Alerts</h3>
            <div className="alerts-list">
              {alerts.map((alert, index) => (
                <div key={index} className={`alert-item ${alert.type}`}>
                  <div className="alert-icon">{alert.icon}</div>
                  <div className="alert-message">{alert.message}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Feeding Schedule */}
        <div className="schedule-section dashboard-card">
          <h3><FaClock /> Daily Feeding Schedule</h3>
          <div className="schedule-cards">
            {upcomingReminders.map((reminder, index) => (
              <div key={index} className={`schedule-card ${reminder.status}`}>
                <div className="schedule-time">
                  <FaClock /> {reminder.time}
                </div>
                <div className="schedule-pond">{reminder.pond}</div>
                <div className={`schedule-status ${reminder.status}`}>
                  {reminder.status === "upcoming" && "⏰ Coming up"}
                  {reminder.status === "scheduled" && "📅 Scheduled"}
                  {reminder.status === "missed" && "❌ Missed"}
                </div>
                {reminder.status === "upcoming" && (
                  <button className="reminder-btn" onClick={() => alert(`Reminder set for ${reminder.time}`)}>
                    <FaBell /> Set Reminder
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="schedule-note">
            ⏰ Feed at scheduled times. Observe fish appetite and adjust accordingly.
          </div>
        </div>

        {/* Species-specific Tips */}
        {currentStatus && (
          <div className="tips-section dashboard-card">
            <h3><FaFish /> Tips for {currentStatus.species}</h3>
            <div className="tips-grid">
              {Object.entries(currentStatus.guidance.conditions).map(([condition, tip]) => (
                <div key={condition} className="tip-card">
                  <div className="tip-header">
                    {condition === "highTemp" && "🌡️ Hot Weather"}
                    {condition === "lowTemp" && "❄️ Cold Weather"}
                    {condition === "rainy" && "🌧️ Rainy Days"}
                    {condition === "active" && "🐟 Active Fish"}
                    {condition === "sluggish" && "😴 Sluggish Fish"}
                  </div>
                  <div className="tip-content">{tip}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedingAssistance;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Overview.css';
import { FaWater, FaFish, FaChartLine, FaThermometerHalf, FaTint, FaExclamationTriangle, FaRobot, FaQrcode,
  FaUtensils, FaHistory, FaCog, FaArrowRight } from 'react-icons/fa';
import { api } from '../../services/api';

const Overview = () => {
  const [data, setData] = useState({
    ponds: [],
    water: null,
    alerts: [],
    activities: [],
    insights: [],
    feed: null,
    stats: {}
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const sensors = await api.getSensors();
        const prediction = await api.predictWater(sensors.ph, sensors.temperature, sensors.turbidity);
        
        const pondData = [
          { id: 1, name: "Main Pond", fishType: "Silver Fish", isActive: "active", size: "5000 fish" },
          { id: 2, name: "Breeding Pond", fishType: "Rohu", isActive: "active", size: "2000 fish" },
          { id: 3, name: "Nursery Pond", fishType: "Mahseer", isActive: "inactive", size: "1000 fish" },
          { id: 4, name: "Z Pond", fishType: "Sole", isActive: "inactive", size: "1000 fish" }
        ];

        const waterData = {
          temp: { reading: sensors.temperature, unit: "°C", ok: sensors.temperature > 30 ? 'warning' : 'good' },
          phLevel: { reading: sensors.ph, unit: "pH", ok: sensors.ph > 8.5 ? 'warning' : 'good' },
          oxygenLevel: { reading: 6.8, unit: "mg/L", ok: "good" },
          score: prediction.confidence,
          rating: prediction.confidence > 80 ? "Good" : "Fair"
        };

        const diseaseWarnings = [
          { id: 1, level: "warning", fishName: "Silver Fish", problem: "Bacterial Infection", howBad: "Medium" },
          { id: 2, level: "alert", fishName: "Rohu", problem: "White Spot", howBad: "Low" }
        ];

        const aiSuggestions = [
          { id: 1, what: "Water Quality Analysis", details: `Water suitable for ${prediction.suitable_fish.toUpperCase()} (${prediction.confidence}% confidence)`, importance: "high" },
          { id: 2, what: "Recommendation", details: `Monitor ${prediction.suitable_fish} behavior regularly`, importance: "medium" }
        ];

        const recentStuff = [
          { id: 1, whatHappened: "Pond Added", where: "New Breeding Pond", when: "10:30 AM", who: "Admin" },
          { id: 2, whatHappened: "Water Check", where: "Main Pond", when: "09:15 AM", outcome: "Normal" },
          { id: 3, whatHappened: "Feed Checked", where: "Premium Fish Meal", when: "Yesterday", outcome: "Real" },
          { id: 4, whatHappened: "Fish Check", where: "Silver Fish", when: "Yesterday", outcome: "Healthy" }
        ];

        const feedCheck = {
          lastChecked: "Premium Fish Meal",
          isReal: "authentic",
          checkedWhen: "Today, 08:45 AM"
        };

        const overallNumbers = {
          pondsWorking: 2,
          totalFishCount: "8000",
          warningsCount: 2,
          aiOn: true
        };

        setData({
          ponds: pondData,
          water: waterData,
          alerts: diseaseWarnings,
          activities: recentStuff,
          insights: aiSuggestions,
          feed: feedCheck,
          stats: overallNumbers
        });
        setIsLoading(false);
        
      } catch (error) {
        console.error('Error loading data:', error);
        setIsLoading(false);
      }
    };

    loadData();
    const timer = setInterval(loadData, 30000);
    return () => clearInterval(timer);
  }, []);

  const pickColor = (status) => {
    if (status === 'good') return '#2ecc71';
    if (status === 'warning') return '#f1c40f';
    if (status === 'critical') return '#e74c3c';
    if (status === 'active') return '#2ecc71';
    if (status === 'inactive') return '#95a5a6';
    return '#3498db';
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Getting dashboard ready...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="top-section card-style">
        <div className="top-left">
          <h1><FaChartLine /> Farm Dashboard</h1>
          <p>Everything about fish farm in one place</p>
        </div>
        <div className="top-numbers">
          <div className="number-box"><span className="number-label">Ponds Running</span><span className="big-number">{data.stats.pondsWorking}</span></div>
          <div className="number-box"><span className="number-label">Water Quality</span><span className="big-number" style={{ color: pickColor(data.water?.rating?.toLowerCase()) }}>{data.water?.score}%</span></div>
          <div className="number-box"><span className="number-label">Alerts</span><span className="big-number">{data.stats.warningsCount}</span></div>
        </div>
      </div>

      <div className="main-content-grid">
        <div className="content-box card-style">
          <div className="box-top"><h3><FaWater /> All Ponds</h3><span className="count-badge">{data.ponds.length} total</span></div>
          <div className="ponds-container">
            {data.ponds.map(pond => (
              <div key={pond.id} className="pond-row">
                <div className="pond-details"><span className="pond-title">{pond.name}</span><span className="pond-fish">{pond.fishType}</span></div>
                <div className="pond-state"><span className="state-dot" style={{ backgroundColor: pickColor(pond.isActive) }}></span><span className="state-text">{pond.isActive}</span></div>
                <div className="pond-size">{pond.size}</div>
              </div>
            ))}
          </div>
          <Link to="/dashboard/pond-management" className="see-more-link">See All Ponds <FaArrowRight /></Link>
        </div>

        <div className="content-box card-style">
          <div className="box-top"><h3><FaTint /> Water Check</h3><span className={`count-badge ${data.water?.rating?.toLowerCase()}`}>{data.water?.rating}</span></div>
          <div className="measurements">
            <div className="measure-row"><FaThermometerHalf className="measure-icon" /><div className="measure-info"><span className="measure-name">Temperature</span><span className="measure-value">{data.water?.temp?.reading} {data.water?.temp?.unit}</span></div><span className="measure-status" style={{ color: pickColor(data.water?.temp?.ok) }}>{data.water?.temp?.ok}</span></div>
            <div className="measure-row"><FaTint className="measure-icon" /><div className="measure-info"><span className="measure-name">pH Level</span><span className="measure-value">{data.water?.phLevel?.reading} {data.water?.phLevel?.unit}</span></div><span className="measure-status" style={{ color: pickColor(data.water?.phLevel?.ok) }}>{data.water?.phLevel?.ok}</span></div>
            <div className="measure-row"><FaFish className="measure-icon" /><div className="measure-info"><span className="measure-name">Oxygen</span><span className="measure-value">{data.water?.oxygenLevel?.reading} {data.water?.oxygenLevel?.unit}</span></div><span className="measure-status" style={{ color: pickColor(data.water?.oxygenLevel?.ok) }}>{data.water?.oxygenLevel?.ok}</span></div>
          </div>
          <Link to="/dashboard/water-quality" className="see-more-link">More Details <FaArrowRight /></Link>
        </div>

        <div className="content-box card-style">
          <div className="box-top"><h3><FaExclamationTriangle /> Fish Health</h3>{data.alerts.length > 0 && <span className="count-badge problem">{data.alerts.length} warnings</span>}</div>
          <div className="warnings-list">
            {data.alerts.length > 0 ? (
              data.alerts.map(alert => (
                <div key={alert.id} className={`warning-item ${alert.level}`}>
                  <div className="warning-symbol">{alert.level === 'critical' ? '🔴' : '🟡'}</div>
                  <div className="warning-content"><div className="warning-title">{alert.problem}</div><div className="warning-info"><span className="warning-fish">{alert.fishName}</span><span className={`warning-level ${alert.howBad?.toLowerCase()}`}>{alert.howBad}</span></div></div>
                </div>
              ))
            ) : (
              <div className="all-good"><div className="good-symbol">✅</div><p>No health problems found</p></div>
            )}
          </div>
          <Link to="/dashboard/disease-detection" className="see-more-link">Check Fish Health <FaArrowRight /></Link>
        </div>

        <div className="content-box card-style">
          <div className="box-top"><h3><FaRobot /> AI Help</h3><span className="count-badge ai-help">{data.insights.length} tips</span></div>
          <div className="tips-list">
            {data.insights.map(tip => (
              <div key={tip.id} className={`tip-item ${tip.importance}`}>
                <div className="tip-main"><div className="tip-heading">{tip.what}</div><div className="tip-details">{tip.details}</div></div>
                <div className={`tip-importance ${tip.importance}`}>{tip.importance}</div>
              </div>
            ))}
          </div>
          <Link to="/dashboard/ai-assistant" className="see-more-link">Talk to AI <FaArrowRight /></Link>
        </div>

        <div className="content-box card-style">
          <div className="box-top"><h3><FaHistory /> What Happened</h3><span className="count-badge">{data.activities.length} things</span></div>
          <div className="activity-list">
            {data.activities.map(activity => (
              <div key={activity.id} className="activity-row">
                <div className="activity-symbol">{activity.whatHappened.includes('Pond') ? '🏊' : activity.whatHappened.includes('Water') ? '💧' : activity.whatHappened.includes('Feed') ? '🍽️' : '🔍'}</div>
                <div className="activity-details">
                  <div className="activity-what">{activity.whatHappened}</div>
                  <div className="activity-where-when"><span className="activity-place">{activity.where}</span><span className="activity-time">{activity.when}</span></div>
                  {activity.outcome && <div className={`activity-outcome ${activity.outcome?.toLowerCase()}`}>{activity.outcome}</div>}
                </div>
              </div>
            ))}
          </div>
          <Link to="/dashboard/reports" className="see-more-link">Full History <FaArrowRight /></Link>
        </div>

        <div className="content-box card-style">
          <div className="box-top"><h3><FaQrcode /> Feed Check</h3><span className={`count-badge ${data.feed?.isReal}`}>{data.feed?.isReal}</span></div>
          <div className="feed-result"><div className="feed-row"><div className="feed-symbol">{data.feed?.isReal === 'authentic' ? '✅' : '⚠️'}</div><div className="feed-info-box"><div className="feed-name">{data.feed?.lastChecked}</div><div className="feed-time">{data.feed?.checkedWhen}</div></div></div></div>
          <div className="quick-numbers"><div className="small-stat"><span className="stat-name">Last Check</span><span className="stat-number">Today</span></div><div className="small-stat"><span className="stat-name">Result</span><span className={`stat-number ${data.feed?.isReal}`}>{data.feed?.isReal}</span></div></div>
          <Link to="/dashboard/feed-auth" className="see-more-link">Check New Feed <FaArrowRight /></Link>
        </div>
      </div>

      <div className="content-box card-style">
        <div className="box-top"><h3><FaUtensils /> Feeding Help</h3><span className="count-badge">New</span></div>
        <div className="feeding-help"><div className="help-tip"><span className="tip-symbol">💡</span><span className="tip-words">Get feeding advice</span></div><div className="help-tip"><span className="tip-symbol">⏰</span><span className="tip-words">Set feeding times</span></div></div>
        <Link to="/dashboard/feeding-assistance" className="see-more-link">Get Help with Feeding <FaArrowRight /></Link>
      </div>

      <div className="system-check card-style">
        <div className="system-top"><h3><FaCog /> Everything Working?</h3><div className="system-ok"><span className="ok-dot"></span>Everything is working fine</div></div>
        <div className="system-parts"><div className="part-item"><span className="part-name">Pond System</span><span className="part-status working">Working</span></div><div className="part-item"><span className="part-name">Water Sensors</span><span className="part-status working">Working</span></div><div className="part-item"><span className="part-name">AI Helper</span><span className="part-status working">Working</span></div><div className="part-item"><span className="part-name">Feed Scanner</span><span className="part-status working">Working</span></div></div>
      </div>
    </div>
  );
};

export default Overview;
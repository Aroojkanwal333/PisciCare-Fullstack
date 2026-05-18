import React, { useState, useEffect } from 'react';
import './WaterQuality.css';
import { FaWater, FaThermometerHalf, FaTint, FaFish, 
  FaExclamationTriangle, FaChartLine, FaHistory,
  FaSync, FaBell, FaDownload, FaTimes
} from 'react-icons/fa';
import { api } from '../../services/api';

const WaterQuality = () => {
  const [waterReadings, setWaterReadings] = useState(null);
  const [computerTips, setComputerTips] = useState([]);
  const [lastUpdateTime, setLastUpdateTime] = useState('');
  const [oldData, setOldData] = useState([]);
  const [seeOldData, setSeeOldData] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const [showAlertBox, setShowAlertBox] = useState(false);

  const checkIfOk = (data) => {
    const newAlerts = [];
    const currentTime = new Date().toLocaleTimeString();
    
    if (data.temperature.value > data.temperature.max) {
      newAlerts.push({
        id: Date.now(),
        kind: 'bad',
        heading: 'Too Hot!',
        info: `Temp is ${data.temperature.value}°C but max is ${data.temperature.max}°C`,
        what: 'temperature',
        number: data.temperature.value,
        limit: data.temperature.max,
        when: currentTime,
        seenIt: false,
        howBad: 'high'
      });
    }
    
    if (data.oxygen.value < data.oxygen.min) {
      newAlerts.push({
        id: Date.now() + 1,
        kind: 'bad',
        heading: 'Need More Air!',
        info: `Oxygen is ${data.oxygen.value} mg/L, need at least ${data.oxygen.min} mg/L`,
        what: 'oxygen',
        number: data.oxygen.value,
        limit: data.oxygen.min,
        when: currentTime,
        seenIt: false,
        howBad: 'high'
      });
    }
    
    if (data.ph.value < data.ph.min || data.ph.value > data.ph.max) {
      const problem = data.ph.value < data.ph.min ? 'low' : 'high';
      newAlerts.push({
        id: Date.now() + 2,
        kind: 'watch',
        heading: `pH is ${problem.toUpperCase()}`,
        info: `pH is ${data.ph.value}, should be ${data.ph.min} to ${data.ph.max}`,
        what: 'ph',
        number: data.ph.value,
        limit: `${data.ph.min}-${data.ph.max}`,
        when: currentTime,
        seenIt: false,
        howBad: 'medium'
      });
    }
    
    if (newAlerts.length > 0) {
      setAlerts(prev => [...newAlerts, ...prev.slice(0, 9)]);
      
      if (Notification.permission === 'granted' && newAlerts.some(a => a.howBad === 'high')) {
        const badAlert = newAlerts.find(a => a.howBad === 'high');
        if (badAlert) {
          new Notification(badAlert.heading, {
            body: badAlert.info,
            icon: '/favicon.ico'
          });
        }
      }
    }
  };

  const getPastInfo = () => {
    const past = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date();
      day.setDate(day.getDate() - i);
      past.push({
        date: day.toLocaleDateString('en-US', { weekday: 'short' }),
        temperature: 26 + Math.random() * 2,
        ph: 7 + Math.random() * 0.5,
        oxygen: 6 + Math.random() * 1.5,
      });
    }
    setOldData(past);
  };

  const getWaterData = async () => {
    try {
      const sensors = await api.getSensors();
      const prediction = await api.predictWater(sensors.ph, sensors.temperature, sensors.turbidity);
      
      const newData = {
        temperature: { 
          value: sensors.temperature, 
          unit: "°C", 
          status: sensors.temperature > 30 ? 'warning' : 'good', 
          optimal: "26-30°C",
          min: 26,
          max: 30,
          trend: "stable"
        },
        ph: { 
          value: sensors.ph, 
          unit: "pH", 
          status: sensors.ph > 8.5 ? 'warning' : 'good', 
          optimal: "6.5-8.5",
          min: 6.5,
          max: 8.5,
          trend: "stable"
        },
        oxygen: { 
          value: 6.8, 
          unit: "mg/L", 
          status: "good", 
          optimal: ">5 mg/L",
          min: 5,
          max: 10,
          trend: "stable"
        },
        turbidity: { 
          value: sensors.turbidity, 
          unit: "NTU", 
          status: sensors.turbidity > 20 ? 'warning' : 'good', 
          optimal: "<20 NTU",
          min: 0,
          max: 20,
          trend: "stable"
        },
        salinity: { 
          value: 25, 
          unit: "ppt", 
          status: "good", 
          optimal: "15-30 ppt",
          min: 15,
          max: 30,
          trend: "stable"
        }
      };
      
      setWaterReadings(newData);
      setLastUpdateTime(new Date().toLocaleTimeString());
      
      setComputerTips([
        {
          id: 1,
          type: "water",
          title: `Water suitable for ${prediction.suitable_fish.toUpperCase()}`,
          description: `${prediction.confidence}% confidence - Current conditions favor ${prediction.suitable_fish}`,
          confidence: prediction.confidence,
          whatToDo: `Monitor ${prediction.suitable_fish} behavior regularly`,
          priority: "medium",
          icon: "🐟"
        },
        {
          id: 2,
          type: "feeding",
          title: "Regular Feeding Schedule",
          description: "Maintain consistent feeding times",
          confidence: 85,
          whatToDo: "Feed 2-3 times daily",
          priority: "low",
          icon: "📈"
        },
        {
          id: 3,
          type: "health",
          title: "Regular Monitoring",
          description: "Keep observing fish behavior",
          confidence: 90,
          whatToDo: "Check fish activity daily",
          priority: "low",
          icon: "✅"
        }
      ]);
      
      checkIfOk(newData);
      
    } catch (error) {
      console.error('Error fetching water data:', error);
    }
  };

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    getWaterData();
    getPastInfo();
    
    const timerId = setInterval(() => {
      getWaterData();
    }, 30000);

    return () => clearInterval(timerId);
  }, []);

  const markSeen = (id) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === id ? { ...alert, seenIt: true } : alert
      )
    );
  };

  const clearAlertsAll = () => {
    setAlerts([]);
  };

  const countNewAlerts = () => {
    return alerts.filter(a => !a.seenIt).length;
  };

  if (!waterReadings) return <div className="loading">Loading water data...</div>;

  const getEmoji = (status) => {
    if (status === "good") return <span className="status-icon good">✅</span>;
    if (status === "warning") return <span className="status-icon warning">⚠️</span>;
    if (status === "critical") return <span className="status-icon critical">🔴</span>;
    return <span className="status-icon">⚪</span>;
  };

  const getArrow = (trend) => {
    if (trend === "increasing") return "📈";
    if (trend === "decreasing") return "📉";
    if (trend === "stable") return "➡️";
    return "";
  };

  const getWaterScore = () => {
    let total = 0;
    Object.values(waterReadings).forEach(item => {
      const score = Math.max(0, Math.min(1, 
        1 - Math.abs(item.value - (item.min + item.max) / 2) / (item.max - item.min)
      ));
      total += score;
    });
    return Math.round((total / Object.keys(waterReadings).length) * 100);
  };

  const waterScore = getWaterScore();

  const getWaterLevel = (score) => {
    if (score >= 90) return { label: "Excellent", color: "#2ecc71" };
    if (score >= 75) return { label: "Good", color: "#3498db" };
    if (score >= 60) return { label: "Fair", color: "#f1c40f" };
    return { label: "Poor", color: "#e74c3c" };
  };

  const waterLevel = getWaterLevel(waterScore);

  const saveFile = () => {
    const fileContent = `
      PISCI CARE - WATER REPORT
      =========================
      
      Date: ${new Date().toLocaleString()}
      Water Score: ${waterScore}% (${waterLevel.label})
      
      CURRENT DATA:
      ${Object.entries(waterReadings).map(([name, data]) => 
        `• ${name.charAt(0).toUpperCase() + name.slice(1)}: ${data.value} ${data.unit} (${data.status})`
      ).join('\n')}
      
      COMPUTER IDEAS:
      ${computerTips.map(tip => 
        `• ${tip.title}: ${tip.whatToDo}`
      ).join('\n')}
      
      ALERTS:
      ${alerts.slice(0, 5).map(alert => 
        `• [${alert.when}] ${alert.heading}: ${alert.info}`
      ).join('\n')}
      
      ---
      PisciCare System
    `;
    
    const blob = new Blob([fileContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Water-Report-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="water-quality">
      {showAlertBox && (
        <div className="notification-panel-overlay">
          <div className="notification-panel dashboard-card">
            <div className="notification-header">
              <h3><FaBell /> Alerts ({alerts.length})</h3>
              <div className="notification-actions">
                <button className="mark-all-read" onClick={() => setAlerts(prev => prev.map(a => ({...a, seenIt: true})))}>Mark all as read</button>
                <button className="clear-all" onClick={clearAlertsAll}>Clear all</button>
                <button className="close-panel" onClick={() => setShowAlertBox(false)}><FaTimes /></button>
              </div>
            </div>
            {alerts.length === 0 ? (
              <div className="no-notifications"><div className="no-notif-icon">✅</div><p>No alerts right now</p><p className="sub-text">Everything looks good</p></div>
            ) : (
              <div className="notifications-list">
                {alerts.map(alert => (
                  <div key={alert.id} className={`notification-item ${alert.kind} ${alert.seenIt ? 'read' : 'unread'}`} onClick={() => markSeen(alert.id)}>
                    <div className="notification-icon">{alert.kind === 'bad' ? '🔴' : '🟡'}</div>
                    <div className="notification-content">
                      <div className="notification-title">{alert.heading}{!alert.seenIt && <span className="unread-dot"></span>}</div>
                      <div className="notification-message">{alert.info}</div>
                      <div className="notification-details"><span className="notification-param">{alert.what}</span><span className="notification-time">{alert.when}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="section-header dashboard-card">
        <div className="header-top">
          <div className="header-title-section">
            <h2><FaWater /> Water Quality Monitoring</h2>
            <div className="header-subtitle"><span className="live-indicator">Live sensors updating every 30 seconds</span></div>
          </div>
          <div className="header-actions-top">
            <div className="notification-bell-container">
              <button className="notification-bell-btn" onClick={() => setShowAlertBox(!showAlertBox)}><FaBell />{countNewAlerts() > 0 && <span className="notification-badge">{countNewAlerts()}</span>}</button>
            </div>
            <button className="refresh-btn-header" onClick={() => window.location.reload()}><FaSync /> Refresh</button>
          </div>
        </div>
        <div className="header-stats">
          <div className="quality-index">
            <span className="index-label">WATER QUALITY INDEX</span>
            <div className="index-display"><span className="index-value" style={{ color: waterLevel.color }}>{waterScore}%</span><span className="index-level" style={{ background: waterLevel.color }}>{waterLevel.label}</span></div>
          </div>
          <div className="header-controls">
            <span className="update-time">Last updated: {lastUpdateTime}</span>
            <div className="header-actions-bottom">
              {alerts.filter(a => !a.seenIt).length > 0 && <span className="active-alerts">{alerts.filter(a => !a.seenIt).length} active alert{alerts.filter(a => !a.seenIt).length > 1 ? 's' : ''}</span>}
              <button className="history-btn" onClick={() => setSeeOldData(!seeOldData)}><FaHistory /> {seeOldData ? 'Hide History' : 'Show History'}</button>
            </div>
          </div>
        </div>
      </div>

      <div className="parameters-section dashboard-card">
        <div className="section-title">
          <h3>Current Water Parameters</h3>
          <div className="title-right">
            <span className="sensor-count">{Object.keys(waterReadings).length} sensors active</span>
            {alerts.length > 0 && <span className="alert-summary">{alerts.filter(a => a.kind === 'bad').length} critical, {alerts.filter(a => a.kind === 'watch').length} warnings</span>}
          </div>
        </div>
        <div className="parameters-grid">
          {Object.entries(waterReadings).map(([key, data]) => {
            const paramAlerts = alerts.filter(a => a.what === key && !a.seenIt);
            return (
              <div key={key} className={`parameter-card ${data.status} ${paramAlerts.length > 0 ? 'has-alert' : ''}`}>
                <div className="parameter-header">
                  <div className="parameter-icon">
                    {key === "temperature" && <FaThermometerHalf />}
                    {key === "ph" && <FaTint />}
                    {key === "oxygen" && <FaFish />}
                    {!["temperature", "ph", "oxygen"].includes(key) && <FaWater />}
                  </div>
                  <div className="parameter-info">
                    <span className="parameter-name">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                    <span className="parameter-trend">{getArrow(data.trend)} {data.trend}</span>
                  </div>
                  <div className="parameter-status">
                    {getEmoji(data.status)}
                    {paramAlerts.length > 0 && <span className="alert-indicator">⚠️</span>}
                  </div>
                </div>
                <div className="parameter-value">{data.value} <span className="parameter-unit">{data.unit}</span>{(data.value > data.max || data.value < data.min) && <span className="threshold-warning">⚠️ Outside range</span>}</div>
                <div className="parameter-progress">
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${((data.value - data.min) / (data.max - data.min)) * 100}%`, background: data.status === "good" ? "#2ecc71" : data.status === "warning" ? "#f1c40f" : "#e74c3c" }}></div></div>
                  <div className="progress-labels"><span className="min-label">{data.min}{data.unit}</span><span className="optimal-label">Optimal: {data.optimal}</span><span className="max-label">{data.max}{data.unit}</span></div>
                </div>
                {paramAlerts.length > 0 && (
                  <div className="parameter-alert-preview">
                    <div className="alert-preview-header"><FaExclamationTriangle /> Alert</div>
                    <div className="alert-preview-message">{paramAlerts[0].info}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {seeOldData && (
        <div className="history-section dashboard-card">
          <h3><FaChartLine /> 7-Day Historical Trends</h3>
          <div className="history-chart">
            <div className="chart-container">
              <div className="chart-grid">
                {oldData.map((day, index) => (
                  <div key={index} className="chart-day">
                    <div className="day-label">{day.date}</div>
                    <div className="day-bars">
                      <div className="temp-bar bar" style={{ height: `${(day.temperature - 25) * 20}px` }}></div>
                      <div className="ph-bar bar" style={{ height: `${(day.ph - 6.5) * 40}px` }}></div>
                      <div className="oxygen-bar bar" style={{ height: `${(day.oxygen - 5) * 20}px` }}></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="chart-legend">
                <div className="legend-item"><div className="legend-color temp"></div><span>Temperature</span></div>
                <div className="legend-item"><div className="legend-color ph"></div><span>pH Level</span></div>
                <div className="legend-item"><div className="legend-color oxygen"></div><span>Oxygen</span></div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="insights-section dashboard-card">
        <div className="section-title"><h3>AI Insights & Recommendations</h3><span className="insights-count">{computerTips.length} active insights</span></div>
        <div className="insights-grid">
          {computerTips.map(insight => (
            <div key={insight.id} className={`insight-card ${insight.priority}`}>
              <div className="insight-header">
                <div className="insight-icon">{insight.icon}</div>
                <div className="insight-title"><h4>{insight.title}</h4><span className="insight-confidence">{insight.confidence}% confidence</span></div>
                <div className={`priority-badge ${insight.priority}`}>{insight.priority.toUpperCase()}</div>
              </div>
              <p className="insight-description">{insight.description}</p>
              <div className="insight-recommendation"><FaExclamationTriangle className="rec-icon" /><div><strong>Recommendation:</strong> {insight.whatToDo}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="actions-section dashboard-card">
        <div className="actions-header"><h3><FaBell /> Actions & Alerts</h3><div className="action-buttons"><button className="download-btn" onClick={saveFile}><FaDownload /> Download Report</button><button className="notification-view-btn" onClick={() => setShowAlertBox(true)}><FaBell /> View All Notifications ({alerts.length})</button></div></div>
        <div className="alerts-grid">
          {Object.entries(waterReadings).filter(([_, data]) => data.status === "warning" || data.status === "critical").map(([key, data]) => (
            <div key={key} className={`alert-card ${data.status}`}>
              <div className="alert-header"><FaExclamationTriangle /><h4>{key.toUpperCase()} Alert</h4></div>
              <p>Current value: <strong>{data.value} {data.unit}</strong> (Optimal: {data.optimal})</p>
              <div className="alert-actions"><button className="action-btn">View Details</button><button className="action-btn primary">Take Action</button></div>
            </div>
          ))}
          {Object.values(waterReadings).every(data => data.status === "good") && (
            <div className="all-good-alert"><div className="good-icon">✅</div><div><h4>All Parameters Normal</h4><p>All water quality parameters are within optimal ranges. No immediate action required.</p></div></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WaterQuality;
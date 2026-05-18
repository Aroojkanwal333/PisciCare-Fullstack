import React, { useState, useEffect } from 'react';
import './Header.css';
import { FaBell, FaUserCircle, FaExclamationTriangle, FaCheck } from 'react-icons/fa';

const Header = () => {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const mockNotifications = [
      {
        id: 1,
        type: "warning",
        message: "Pond 1: pH level critical (8.9)",
        time: "5 min ago",
        read: false
      },
      {
        id: 2,
        type: "info",
        message: "Pond 2: Feeding completed",
        time: "1 hour ago",
        read: true
      },
      {
        id: 3,
        type: "critical",
        message: "Low oxygen levels detected!",
        time: "Just now",
        read: false
      }
    ];
    setNotifications(mockNotifications);
  }, []);

  const criticalAlerts = notifications.filter(n => n.type === "critical" && !n.read);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  return (
    <div className="dashboard-header">
      <div className="header-left">
        <h1 className="header-title">Aquaculture Dashboard</h1>
        <div className="header-subtitle">
          Real-time monitoring & AI insights
        </div>
      </div>

      <div className="header-right">
        {/* Notifications */}
        <div className="notification-container">
          <button 
            className="notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <FaBell />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h3>Notifications</h3>
                <span className="notification-count">{notifications.length}</span>
              </div>
              <div className="notification-list">
                {notifications.length === 0 ? (
                  <div className="notification-empty">
                    <p>No notifications</p>
                  </div>
                ) : (
                  notifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className={`notification-item ${notification.type} ${notification.read ? 'read' : ''}`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <FaExclamationTriangle className="notification-icon" />
                      <div className="notification-content">
                        <p className="notification-message">{notification.message}</p>
                        <span className="notification-time">{notification.time}</span>
                      </div>
                      {!notification.read && (
                        <div className="unread-dot"></div>
                      )}
                    </div>
                  ))
                )}
              </div>
              {notifications.length > 0 && (
                <button className="mark-all-read" onClick={markAllAsRead}>
                  <FaCheck /> Mark all as read
                </button>
              )}
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="user-profile">
          <FaUserCircle className="user-avatar" />
          <div className="user-info">
            <span className="user-name">John Aquafarm</span>
            <span className="user-role">Aqua Farmer</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
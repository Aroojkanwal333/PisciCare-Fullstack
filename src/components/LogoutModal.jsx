import React from 'react';
import './LogoutModal.css';
import { FaSignOutAlt, FaTimes, FaExclamationTriangle } from 'react-icons/fa';

const LogoutModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="logout-modal-overlay">
      <div className="logout-modal">
        <div className="modal-header">
          <div className="modal-icon">
            <FaExclamationTriangle />
          </div>
          <h3>Confirm Logout</h3>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <div className="modal-content">
          <p>Are you sure you want to logout from PisciCare?</p>
          <div className="warning-note">
            <FaExclamationTriangle />
            <span>You will be redirected to the login page.</span>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="logout-btn" onClick={onConfirm}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
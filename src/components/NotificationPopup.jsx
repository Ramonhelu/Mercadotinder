import React from 'react';
import { FaCheckCircle, FaHeart, FaTimesCircle, FaStar } from 'react-icons/fa';
import './NotificationPopup.css';

const icons = {
  success: <FaCheckCircle />,
  love: <FaHeart />,
  error: <FaTimesCircle />,
  star: <FaStar />
};

const iconColors = {
  success: '#2ecc71', // Verde
  love: '#e74c3c', // Rojo
  error: '#e74c3c', // Rojo
  star: '#f1c40f' // Amarillo
}

function NotificationPopup({ message, isVisible, type = 'success' }) {
  if (!isVisible) {
    return null;
  }

  const icon = icons[type] || icons.success;
  const iconColor = iconColors[type] || iconColors.success;

  return (
    <div className="notification-popup">
      <div className="popup-icon" style={{ color: iconColor }}>
        {icon}
      </div>
      <span>{message}</span>
    </div>
  );
}

export default NotificationPopup;
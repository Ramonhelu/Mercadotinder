import React from 'react';
import './EmptyStateView.css'; // Crearemos este archivo a continuación

function EmptyStateView({ icon, title, message, buttonText, onButtonClick }) {
  return (
    <div className="empty-state-container">
      <div className="empty-state-icon">{icon}</div>
      <h2>{title}</h2>
      <p>{message}</p>
      <button className="empty-state-button" onClick={onButtonClick}>
        {buttonText}
      </button>
    </div>
  );
}

export default EmptyStateView;
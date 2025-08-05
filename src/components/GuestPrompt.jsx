import React from 'react';
import { FaUserCircle, FaSignInAlt } from 'react-icons/fa';
import './GuestPrompt.css'; // Crearemos este archivo a continuación

// Este componente recibe un mensaje personalizable y la función de login
function GuestPrompt({ onLogin, message }) {
  return (
    <div className="guest-prompt-container">
      <FaUserCircle className="guest-prompt-icon" />
      <h2>Explora como Invitado</h2>
      <p>
        {message || "Inicia sesión para acceder a esta función y guardar tu progreso."}
      </p>
      <button className="guest-prompt-button" onClick={onLogin}>
        <FaSignInAlt /> Iniciar Sesión / Crear Cuenta
      </button>
    </div>
  );
}

export default GuestPrompt;
import React from 'react';
import { FaBell, FaGift } from 'react-icons/fa';
import logo from '../assets/logo2.png';
import './Header.css';

function Header({ user, onNavigateToRewards }) { // Recibimos el prop para la navegación
  return (
    <header className="header-container">
      <img src={logo} alt="MercadoTinder Logo" className="header-logo" />
      
      <div className="header-user-info">
        {/* Renderizado condicional: mostramos diferentes cosas si hay usuario o no */}
        {user ? (
          <>
            {/* Contenedor de Créditos */}
            <div className="credits-container" onClick={onNavigateToRewards}>
              <FaGift className="credits-icon" />
              <span>${parseFloat(user.credits_balance || 0).toFixed(2)}</span>
            </div>

            <span className="user-greeting">Hola, {user.name}</span>
            
            <button className="notifications-button">
              <FaBell />
            </button>
          </>
        ) : (
          <span className="user-greeting">Hola, Invitado</span>
        )}
      </div>
    </header>
  );
}

export default Header;
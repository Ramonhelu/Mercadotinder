import React from 'react';
import { FaEdit, FaReceipt, FaHeart, FaGift, FaBell, FaSignOutAlt } from 'react-icons/fa';
import GuestPrompt from '../components/GuestPrompt'; // Importamos el componente
import './ProfileView.css';

function ProfileView({ 
  user, 
  onLogin, 
  onLogout, 
  onNavigateToFavoritesGrid, 
  onNavigateToRewards,
  onNavigateToEditProfile,
  onNavigateToOrders
}) {
  
  const handleNotifications = () => {
    alert('Activando notificaciones... (Funcionalidad simulada)');
  };

  // --- ¡LÓGICA CLAVE! ---
  // Si no hay usuario, mostramos el GuestPrompt y terminamos.
  if (!user) {
    return (
      <GuestPrompt 
        onLogin={onLogin} 
        message="Inicia sesión para editar tu perfil, ver tus compras, guardar tus gustos y mucho más."
      />
    );
  }

  // El resto del componente solo se renderiza si el usuario está logueado.
  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={user.avatar} alt="Avatar" className="profile-avatar" />
        <h2 className="profile-name">{user.name}</h2>
        <p className="profile-email">{user.email}</p>
      </div>
      
      <div className="profile-menu">
        <button className="menu-item" onClick={onNavigateToEditProfile}>
          <FaEdit className="menu-icon" />
          <span>Editar Perfil</span>
          <span className="arrow">{'>'}</span>
        </button>
        <button className="menu-item" onClick={onNavigateToOrders}>
          <FaReceipt className="menu-icon" />
          <span>Mis Compras</span>
          <span className="arrow">{'>'}</span>
        </button>
        <button className="menu-item" onClick={onNavigateToFavoritesGrid}>
          <FaHeart className="menu-icon" />
          <span>Mis Gustos</span>
          <span className="arrow">{'>'}</span>
        </button>
        <button className="menu-item" onClick={onNavigateToRewards}>
          <FaGift className="menu-icon" />
          <span>Invita y Gana</span>
          <span className="arrow">{'>'}</span>
        </button>
        <button className="menu-item" onClick={handleNotifications}>
          <FaBell className="menu-icon" />
          <span>Activar Notificaciones</span>
          <span className="arrow">{'>'}</span>
        </button>
      </div>
      
      <div className="profile-actions">
        <button className="profile-action-button secondary" onClick={onLogout}>
          <FaSignOutAlt /> Cerrar Sesión
        </button>
      </div>
    </div>
  );
}

export default ProfileView;
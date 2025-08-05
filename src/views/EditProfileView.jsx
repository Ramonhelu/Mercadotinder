import React from 'react';
import { FaArrowLeft, FaCamera, FaSave, FaMapMarkerAlt, FaPlus } from 'react-icons/fa';
import './EditProfileView.css';

// Usaremos datos de prueba para las direcciones
const mockAddresses = [
  { id: 1, alias: 'Casa', address: 'Av. Siempre Viva 742, Springfield', isDefault: true },
  { id: 2, alias: 'Oficina', address: 'Calle Falsa 123, Capital', isDefault: false },
];

function EditProfileView({ user, onGoBack }) {
  
  const handleSave = (e) => {
    e.preventDefault();
    alert('¡Perfil guardado! (Funcionalidad simulada)');
    onGoBack();
  };
  
  const handleAddAddress = () => {
    alert('Abriendo formulario para añadir nueva dirección... (Funcionalidad simulada)');
  };

  if (!user) {
    return (
      <div className="edit-profile-container">
        <p>Debes iniciar sesión para editar tu perfil.</p>
        <button onClick={onGoBack}>Volver</button>
      </div>
    );
  }

  return (
    <div className="edit-profile-container">
      <header className="edit-profile-header">
        <button onClick={onGoBack} className="back-button">
          <FaArrowLeft />
        </button>
        <h1>Editar Perfil</h1>
      </header>
      
      <form className="edit-profile-form" onSubmit={handleSave}>
        <div className="avatar-uploader">
          <img src={user.avatar} alt="Avatar" className="form-avatar" />
          <div className="camera-icon-overlay">
            <FaCamera />
          </div>
        </div>
        
        <div className="form-section">
          <h3>Datos Personales</h3>
          <div className="form-group">
            <label htmlFor="name">Nombre Completo</label>
            <input type="text" id="name" defaultValue={user.name} />
          </div>
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input type="email" id="email" defaultValue={user.email} />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Teléfono</label>
            <input type="tel" id="phone" placeholder="Ej: 11 2345 6789" />
          </div>
        </div>
        
        <div className="form-section">
          <h3>Direcciones de Entrega</h3>
          <div className="address-list">
            {mockAddresses.map(addr => (
              <div key={addr.id} className="address-card">
                <div className="address-icon"><FaMapMarkerAlt /></div>
                <div className="address-details">
                  <p className="address-alias">{addr.alias} {addr.isDefault && <span className="default-badge">Principal</span>}</p>
                  <p className="address-text">{addr.address}</p>
                </div>
                <button type="button" className="edit-address-btn">Editar</button>
              </div>
            ))}
          </div>
          <button type="button" className="add-address-btn" onClick={handleAddAddress}>
            <FaPlus /> Añadir nueva dirección
          </button>
        </div>
        
        <button type="submit" className="save-button">
          <FaSave /> Guardar Cambios
        </button>
      </form>
    </div>
  );
}

export default EditProfileView;
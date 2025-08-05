import React, { useState } from 'react';
import { FaUserPlus } from 'react-icons/fa';
import './LoginView.css'; // Reutilizamos los mismos estilos

function RegisterView({ onRegister, onNavigateToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Estado para la carga

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!name || !email || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    setIsLoading(true); // Empezamos a cargar

    // La función 'onRegister' que viene de App.jsx es asíncrona.
    // Manejamos el éxito y el error aquí mismo.
    onRegister(name, email, password)
      .then(() => {
        // App.jsx se encargará de mostrar la notificación de éxito y cambiar de vista
        setIsLoading(false);
      })
      .catch(err => {
        // Si hay un error, lo mostramos en el formulario
        setError(err.message || 'Ocurrió un error. Inténtalo de nuevo.');
        setIsLoading(false);
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Crear Cuenta</h1>
        <form onSubmit={handleSubmit}>
          <div className="auth-group">
            <label htmlFor="name">Nombre</label>
            <input 
              type="text" 
              id="name" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre completo"
              disabled={isLoading} // Deshabilitamos mientras carga
            />
          </div>
          <div className="auth-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              disabled={isLoading}
            />
          </div>
          <div className="auth-group">
            <label htmlFor="password">Contraseña</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              disabled={isLoading}
            />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="auth-button" disabled={isLoading}>
            {isLoading ? (
              'Creando cuenta...'
            ) : (
              <>
                <FaUserPlus /> Registrarme
              </>
            )}
          </button>
        </form>
        <p className="auth-switch">
          ¿Ya tienes una cuenta? <span onClick={onNavigateToLogin}>Inicia sesión</span>
        </p>
      </div>
    </div>
  );
}

export default RegisterView;
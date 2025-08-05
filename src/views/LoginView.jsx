import React, { useState } from 'react';
import { FaSignInAlt } from 'react-icons/fa';
import './LoginView.css';

function LoginView({ onLogin, onNavigateToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Estado para la carga

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Por favor, completa ambos campos.');
      return;
    }

    setIsLoading(true); // Empezamos a cargar

    // La función onLogin que viene de App.jsx es asíncrona
    onLogin(email, password)
      .catch(err => {
        // Si hay un error (ej. contraseña incorrecta), lo mostramos
        setError(err.message || 'Error al iniciar sesión.');
        setIsLoading(false); // Detenemos la carga en caso de error
      });
      // No necesitamos un .then() porque App.jsx se encargará de cambiar la vista si el login es exitoso.
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Iniciar Sesión</h1>
        <form onSubmit={handleSubmit}>
          <div className="auth-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              disabled={isLoading} // Deshabilitamos mientras carga
            />
          </div>
          <div className="auth-group">
            <label htmlFor="password">Contraseña</label>
            <input 
              type="password" 
              id="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={isLoading}
            />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="auth-button" disabled={isLoading}>
            {isLoading ? (
              'Ingresando...'
            ) : (
              <>
                <FaSignInAlt /> Ingresar
              </>
            )}
          </button>
        </form>
        <p className="auth-switch">
          ¿No tienes una cuenta? <span onClick={onNavigateToRegister}>Regístrate aquí</span>
        </p>
      </div>
    </div>
  );
}

export default LoginView;
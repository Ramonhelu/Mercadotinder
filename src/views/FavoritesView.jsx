import React from 'react';
import { FaArrowLeft, FaStar, FaHeart } from 'react-icons/fa';
import GuestPrompt from '../components/GuestPrompt'; // Importamos el componente reutilizable
import './FavoritesView.css';

function FavoritesView({ 
  favorites, 
  superFavorites, 
  onProductSelect, 
  onGoBack,
  onRemoveFavorite,
  onRemoveSuperFavorite,
  user, // Recibimos el estado del usuario
  onLogin // Recibimos la función para iniciar sesión
}) {

  // --- ¡LÓGICA CLAVE! ---
  // Si no hay un usuario logueado, mostramos el componente GuestPrompt y terminamos.
  if (!user) {
    return (
      <GuestPrompt 
        onLogin={onLogin} 
        message="¡No pierdas tus hallazgos! Inicia sesión para guardar y ver tus Favoritos y Super Likes." 
      />
    );
  }

  // El componente interno para cada tarjeta
  const ProductCard = ({ product, isSuper }) => {
    
    const handleIconClick = (e) => {
      e.stopPropagation(); // Evita que el clic se propague a la tarjeta
      if (isSuper) {
        onRemoveSuperFavorite(product.id);
      } else {
        onRemoveFavorite(product.id);
      }
    };

    return (
      <div className="favorite-card" onClick={() => onProductSelect(product)}>
        <img src={product.images[0]} alt={product.name} className="favorite-card-image" />
        <div className="favorite-card-info">
          
          <button className="favorite-icon-button" onClick={handleIconClick}>
            {isSuper ? <FaStar className="super-like-icon" /> : <FaHeart className="like-icon" />}
          </button>
          
          <p className="favorite-card-name">{product.name}</p>
          <p className="favorite-card-price">${product.price}</p>
        </div>
      </div>
    );
  };

  // El resto del componente se renderiza solo si el usuario está logueado
  return (
    <div className="favorites-container">
      <header className="favorites-header">
        <button onClick={onGoBack} className="back-button">
          <FaArrowLeft />
        </button>
        <h1>Mis Gustos</h1>
      </header>

      {/* Sección de Super Likes */}
      <section className="favorites-section">
        <h2>
          <FaStar style={{ color: '#f1c40f', marginRight: '8px' }} />
          Super Likes
        </h2>
        {superFavorites.length > 0 ? (
          <div className="favorites-grid">
            {superFavorites.map(product => (
              <ProductCard key={`super-${product.id}`} product={product} isSuper />
            ))}
          </div>
        ) : (
          <p className="empty-message">Aún no tienes Super Likes. ¡Usa la estrella en tus productos preferidos!</p>
        )}
      </section>
      
      <hr className="favorites-divider" />

      {/* Sección de Favoritos normales */}
      <section className="favorites-section">
        <h2>
          <FaHeart style={{ color: '#e74c3c', marginRight: '8px' }}/>
          Favoritos
        </h2>
        {favorites.length > 0 ? (
          <div className="favorites-grid">
            {favorites.map(product => (
              <ProductCard key={`fav-${product.id}`} product={product} />
            ))}
          </div>
        ) : (
          <p className="empty-message">Desliza a la derecha para guardar productos aquí.</p>
        )}
      </section>
    </div>
  );
}

export default FavoritesView;
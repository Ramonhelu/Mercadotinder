import React from 'react';
import { FaStar, FaHeart } from 'react-icons/fa';
// Ya no importamos 'mockCategories'
import './DiscoverView.css';

// Ahora recibe 'categories' como un prop
function DiscoverView({ categories, onCategorySelect, onNavigateToFavoritesSwipe, onNavigateToParaTi }) {
  return (
    <div className="discover-container">
      <h1 className="discover-title">Elige tu Aventura</h1>
      <p className="discover-subtitle">¿Qué te gustaría descubrir hoy?</p>
      
      <div className="para-ti-banner" onClick={onNavigateToParaTi}>
        <div className="para-ti-icon"><FaStar /></div>
        <h3>Para Ti</h3>
        <p>Una selección inteligente basada en tus gustos.</p>
      </div>

      <div className="shortcuts-container">
        <div className="shortcut-card favorites" onClick={() => onNavigateToFavoritesSwipe('normal')}>
          <div className="shortcut-icon"><FaHeart /></div>
          <div className="shortcut-text">
            <h4>Mis Favoritos</h4>
            <p>Revisa los productos que te gustaron</p>
          </div>
        </div>
        <div className="shortcut-card superlikes" onClick={() => onNavigateToFavoritesSwipe('super')}>
          <div className="shortcut-icon"><FaStar /></div>
          <div className="shortcut-text">
            <h4>Mis Super Likes</h4>
            <p>Tus productos más deseados</p>
          </div>
        </div>
      </div>
      
      <div className="category-list">
        {categories.map(category => (
          <div 
            key={category.id} 
            className="category-banner"
            style={{ backgroundImage: `url(${category.image_url})` }}
            // --- ¡CORRECCIÓN CLAVE AQUÍ! ---
            // Pasamos el ID numérico, no el slug.
            onClick={() => onCategorySelect(category.id)}
          >
            <div className="card-overlay">
              <h3>{category.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DiscoverView;
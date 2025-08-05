import React from 'react';
import logo from '../assets/logo.png';
import './HomeView.css';

// Ahora recibe 'allProducts' como un prop
function HomeView({ onStart, allProducts }) {
  
  // Creamos la lista para la animación a partir de los productos recibidos
  const itemsForAnimation = [...allProducts, ...allProducts, ...allProducts].slice(0, 50);

  return (
    <div className="home-container">
      <div className="background-animation">
        {itemsForAnimation.map((item, index) => {
          const style = {
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${7 + Math.random() * 3}s`,
            // Leemos de 'item.images[0]' que ya es un array
            backgroundImage: `url(${item.images[0]})`,
          };
          return <div key={`${item.id}-${index}`} className="falling-item" style={style} />;
        })}
      </div>

      <header className="home-header">
        <img src={logo} className="home-logo" alt="Logo de MercadoTinder" />
        <p className="home-tagline">
          La forma más divertida de descubrir productos.
        </p>
        <button className="start-button" onClick={onStart}>
          Empezar a Descubrir
        </button>
      </header>
    </div>
  );
}

export default HomeView;
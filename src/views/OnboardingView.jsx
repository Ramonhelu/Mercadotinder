import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, EffectCards } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-cards';
import './OnboardingView.css';

import { FaHeart, FaTimes, FaShoppingCart, FaUserPlus, FaArrowLeft, FaArrowRight, FaArrowDown, FaArrowUp } from 'react-icons/fa';
import initialProducts from '../data/mockData';

const slidesData = [
  { icon: <FaArrowRight />, title: 'Desliza a la DERECHA', description: 'Para guardar en tus Favoritos.', mainIcon: <FaHeart style={{ color: '#FF4D6D' }} /> },
  { icon: <FaArrowLeft />, title: 'Desliza a la IZQUIERDA', description: 'Si un producto no es para ti.', mainIcon: <FaTimes style={{ color: '#0F1A5B' }} /> },
  { icon: <FaArrowDown />, title: 'Desliza hacia ABAJO', description: 'Para añadir al carrito de compras.', mainIcon: <FaShoppingCart style={{ color: '#FFAA00' }} /> },
  { icon: <FaArrowUp />, title: 'Desliza hacia ARRIBA', description: 'Para ver más detalles del producto.', mainIcon: <FaArrowUp style={{ color: '#0F1A5B' }} /> },
];

function OnboardingView({ onComplete, onNavigateToLogin, allProducts }) {
  
  const productsForAnimation = allProducts && allProducts.length > 0 ? allProducts : initialProducts;
  const itemsForAnimation = [...productsForAnimation, ...productsForAnimation].slice(0, 15);

  return (
    <div className="onboarding-container">
      <div className="background-animation">
        {itemsForAnimation.map((item, index) => {
          const style = {
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${5 + Math.random() * 8}s`,
            backgroundImage: `url(${item.images?.[0]})`,
          };
          return <div key={`${item.id}-${index}`} className="falling-item" style={style} />;
        })}
      </div>

      <Swiper
        effect={'cards'}
        grabCursor={true}
        modules={[EffectCards, Pagination]}
        pagination={{ clickable: true }}
        className="onboarding-swiper"
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide key={index} className="onboarding-slide instruction-slide">
            <div className="slide-content">
              <div className="side-icon-left">{slide.icon}</div>
              <div className="main-icon-container">{slide.mainIcon}</div>
              <div className="side-icon-right">{slide.icon}</div>
            </div>
            <div className="slide-text">
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-description">{slide.description}</p>
            </div>
          </SwiperSlide>
        ))}

        <SwiperSlide className="onboarding-slide final-slide">
            <div className="final-slide-content">
                <div className="final-slide-icon"><FaUserPlus /></div>
                <h2 className="slide-title">¡Todo listo!</h2>
                <p className="slide-description">Crea una cuenta para guardar tus favoritos o continúa como invitado.</p>
                <div className="final-slide-actions">
                  <button className="action-button primary" onClick={onComplete}>Continuar como invitado</button>
                  <button className="action-button secondary" onClick={onNavigateToLogin}>Crear Cuenta / Iniciar Sesión</button>
                </div>
            </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default OnboardingView;
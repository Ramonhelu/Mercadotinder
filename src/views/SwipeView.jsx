import React, { useMemo, useRef } from 'react';
import TinderCard from 'react-tinder-card';
import { FaHeart, FaTimes, FaStar, FaUndo, FaArrowLeft, FaArrowUp, FaSyncAlt, FaShareAlt } from 'react-icons/fa';
import './SwipeView.css';

function SwipeView({ 
  user,
  products, 
  isFavoritesMode,
  interactions,
  onSwipe, 
  onUndoSwipe, 
  canUndo, 
  onProductSelect, 
  onGoBack, 
  onResetCategory 
}) {
  const childRefs = useMemo(() =>
    Array(products.length).fill(0).map(() => React.createRef()),
    [products]
  );

  const canSwipe = products.length > 0;
  const isReviewMode = canSwipe && !isFavoritesMode && products.every(p => interactions && interactions[p.id]);
  const swipeTypeRef = useRef('swipe');

  const swipe = async (dir, type = 'swipe') => {
    if (canSwipe) {
      const currentIndex = products.length - 1;
      if (childRefs[currentIndex]?.current) {
        swipeTypeRef.current = type;
        await childRefs[currentIndex].current.swipe(dir);
      }
    }
  };

  const swiped = (direction, product) => {
    const type = swipeTypeRef.current;
    swipeTypeRef.current = 'swipe';

    if (direction === 'up') {
      onProductSelect(product);
      const productIndex = products.findIndex(p => p.id === product.id);
      if (childRefs[productIndex]?.current) {
        setTimeout(() => {
          childRefs[productIndex].current.restoreCard();
        }, 0);
      }
    } else {
      if (user && (direction === 'right' || type === 'superlike' || direction === 'left')) {
        fetch('http://localhost/mercadotinder-api/api/interactions/save.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            user_id: user.id, 
            product_id: product.id, 
            interaction_type: type === 'superlike' ? 'superlike' : direction === 'right' ? 'like' : 'dislike' 
          })
        });
      }
      onSwipe(direction, product, type);
    }
  };
  
  // --- ¡NUEVA FUNCIÓN PARA EL BOTÓN DE UNDO! ---
  const handleUndo = async () => {
    if (canUndo) {
      onUndoSwipe(); // 1. Le decimos a App.jsx que revierta la lógica de datos
      
      // 2. Buscamos la referencia de la última tarjeta que debería reaparecer
      // Como la lista de productos se habrá actualizado, la tarjeta a restaurar ahora es la última de la nueva lista
      const lastCardIndex = products.length; 
      if (childRefs[lastCardIndex] && childRefs[lastCardIndex].current) {
        await childRefs[lastCardIndex].current.restoreCard(); // 3. Ejecutamos la animación de restauración
      }
    }
  };

  const handleShare = (e, product) => {
    e.stopPropagation();
    const message = `¡Mira este producto increíble que encontré en MercadoTinder! 🤩\n\n*${product.name}* - $${product.price}`;
    const productUrl = `https://mercadotinder.com/producto/${product.id}`; 
    const encodedMessage = encodeURIComponent(`${message}\n${productUrl}`);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="swipe-view-container">
      {canSwipe && (
        <>
          <button onClick={onGoBack} className="go-back-button">
            <FaArrowLeft /> Volver
          </button>
          {!isReviewMode && (
            <div className="swipe-up-indicator">
              <FaArrowUp />
              <span>Ver Detalles</span>
            </div>
          )}
        </>
      )}

      <div className="card-container">
        {products.map((product, index) => (
          <TinderCard
            ref={childRefs[index]}
            className="swipe"
            key={product.id}
            onSwipe={(dir) => swiped(dir, product)}
            preventSwipe={isFavoritesMode ? ['left', 'right', 'down'] : []}
          >
            <div className="card-wrapper" style={{ zIndex: products.length - index }}>
              <div style={{ backgroundImage: `url(${product.images[0]})` }} className="card">
                {product.sale_price && <div className="sale-badge">SALE</div>}
                <div className="card-actions-overlay">
                  <div className="like-counter"><FaHeart /><span>{product.likes_count || 0}</span></div>
                  <button className="share-button" onClick={(e) => handleShare(e, product)}><FaShareAlt /></button>
                </div>
                {isReviewMode && interactions[product.id] === 'like' && <div className="status-icon like-icon"><FaHeart /></div>}
                {isReviewMode && interactions[product.id] === 'superlike' && <div className="status-icon superlike-icon"><FaStar /></div>}
                {isReviewMode && (<div className="review-overlay"><p>Ya has visto este producto</p></div>)}
                <div className="card-info">
                  <h3>{product.name}</h3>
                  <div className="price-container">
                    {product.sale_price ? (
                      <><p className="original-price">${product.price}</p><p className="sale-price">${product.sale_price}</p></>
                    ) : (
                      <p className="price">${product.price}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </TinderCard>
        ))}
        
        {!canSwipe && (
          <div className="no-more-cards">
            {isFavoritesMode ? (
              <p>Has revisado todos tus favoritos.</p>
            ) : (
              <p>Has visto todos los productos de esta categoría.</p>
            )}
            <div className="end-of-deck-actions">
              <button onClick={onGoBack} className="go-back-button-centered">Elegir otra categoría</button>
              {!isFavoritesMode && (
                <button onClick={onResetCategory} className="reset-button">
                  <FaSyncAlt /> Reiniciar categoría
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {canSwipe && (
        <div className="swipe-actions">
          {isReviewMode ? (
             <button onClick={onResetCategory} className="reset-button-main">
               <FaSyncAlt /> Reiniciar para Descubrir de Nuevo
             </button>
          ) : (
            <>
              {!isFavoritesMode && (
                <button onClick={handleUndo} disabled={!canUndo} className="action-button undo">
                  <FaUndo />
                </button>
              )}
              <button onClick={() => swipe('left')} className="action-button dislike"><FaTimes /></button>
              <button onClick={() => swipe('right', 'superlike')} className="action-button superlike"><FaStar /></button>
              <button onClick={() => swipe('right')} className="action-button like"><FaHeart /></button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default SwipeView;
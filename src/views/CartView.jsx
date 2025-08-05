import React from 'react';
import { FaTrash } from 'react-icons/fa';
import GuestPrompt from '../components/GuestPrompt'; // Importamos el componente
import './CartView.css';

// Ahora recibe 'user' y 'onLogin'
function CartView({ items, onQuantityChange, onRemove, user, onLogin }) {

  // Si no hay usuario, mostramos el prompt y terminamos.
  if (!user) {
    return <GuestPrompt onLogin={onLogin} message="Inicia sesión para ver y guardar los productos de tu carrito." />;
  }

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const envio = 0;
  const total = subtotal + envio;

  return (
    <div className="cart-container">
      <h1>Mi Carrito</h1>
      {items.length === 0 ? (
        <p className="empty-cart-message">Tu carrito está vacío.</p>
      ) : (
        <>
          <div className="cart-items-list">
            {items.map(item => (
              <div key={item.product.id} className="cart-item">
                <img src={item.product.images[0]} alt={item.product.name} className="item-image" />
                <div className="item-details">
                  <p className="item-name">{item.product.name}</p>
                  <p className="item-price">${item.product.price}</p>
                  <div className="quantity-selector">
                    <button onClick={() => onQuantityChange(item.product.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onQuantityChange(item.product.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <div className="item-total">
                  <p>${(item.product.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => onRemove(item.product.id)} className="remove-button"><FaTrash /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Envío</span>
              <span>{envio > 0 ? `$${envio.toFixed(2)}` : 'GRATIS'}</span>
            </div>
            <div className="summary-line total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-button">Proceder al Pago</button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartView;
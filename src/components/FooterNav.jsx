import React from 'react';
import { FaPlus, FaStar, FaShoppingCart, FaUser } from 'react-icons/fa';
import './FooterNav.css';

const navItems = [
  { id: 'descubrir', icon: <FaPlus />, label: 'Descubrir' },
  { id: 'para_ti', icon: <FaStar />, label: 'Para Ti' },
  { id: 'carrito', icon: <FaShoppingCart />, label: 'Carrito' },
  { id: 'perfil', icon: <FaUser />, label: 'Perfil' },
];

function FooterNav({ activeTab, setActiveTab, cartItemCount }) {
  return (
    <footer className="footer-nav-container">
      {navItems.map(item => (
        <button 
          key={item.id}
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id)}
        >
          <div className="nav-icon">
            {item.icon}
            {item.id === 'carrito' && cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </div>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </footer>
  );
}

export default FooterNav;
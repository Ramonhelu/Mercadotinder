import React from 'react';
import { FaArrowLeft, FaBoxOpen } from 'react-icons/fa';
import './OrderHistoryView.css';

// Usaremos datos de prueba
const mockOrders = [
  { id: 'MT-78923', date: '28 de Julio, 2024', total: 124.99, status: 'Entregado', items: 3 },
  { id: 'MT-78891', date: '15 de Julio, 2024', total: 45.00, status: 'Entregado', items: 1 },
  { id: 'MT-78854', date: '02 de Julio, 2024', total: 250.00, status: 'Cancelado', items: 1 },
];

function OrderHistoryView({ onGoBack }) {
  return (
    <div className="order-history-container">
      <header className="order-history-header">
        <button onClick={onGoBack} className="back-button">
          <FaArrowLeft />
        </button>
        <h1>Mis Compras</h1>
      </header>

      <div className="orders-list">
        {mockOrders.length > 0 ? (
          mockOrders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-info">
                <p className="order-id">Pedido #{order.id}</p>
                <p className="order-date">{order.date}</p>
                <p className="order-items">{order.items} producto(s)</p>
              </div>
              <div className="order-summary">
                <p className={`order-status ${order.status.toLowerCase()}`}>{order.status}</p>
                <p className="order-total">${order.total}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-orders">
            <FaBoxOpen />
            <p>Aún no has realizado ninguna compra.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistoryView;
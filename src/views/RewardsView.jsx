import React from 'react';
import { FaCopy, FaShareAlt, FaGift, FaArrowLeft } from 'react-icons/fa';
import './RewardsView.css';

// Usaremos datos de prueba mientras no tengamos backend
const rewardsData = {
  credits_balance: '125.50',
  referral_code: 'ALEXDOE123',
  transactions: [
    { type: 'cashback', amount: '12.00', date: '2024-07-29', description: 'Por tu compra de "Zapatillas Pro"' },
    { type: 'referral', amount: '4.50', date: '2024-07-28', description: 'Por la compra de Maria P.' },
    { type: 'cashback', amount: '8.50', date: '2024-07-25', description: 'Por tu compra de "Mochila Urbana"' },
  ]
};

function RewardsView({ onGoBack }) {
  
  const handleCopyCode = () => {
    navigator.clipboard.writeText(rewardsData.referral_code)
      .then(() => alert('¡Código copiado al portapapeles!'))
      .catch(err => console.error('Error al copiar el código: ', err));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: '¡Únete a MercadoTinder!',
        text: `¡Usa mi código ${rewardsData.referral_code} y descubre productos increíbles! Además, ambos ganamos recompensas.`,
        url: 'https://mercadotinder.com', // Cambiar a tu dominio real
      });
    } else {
      handleCopyCode(); // Si no se puede compartir, al menos copia el código
    }
  };

  return (
    <div className="rewards-container">
      <header className="rewards-header">
        <button onClick={onGoBack} className="back-button">
          <FaArrowLeft />
        </button>
        <h1>Invita y Gana</h1>
      </header>
      
      <div className="balance-card">
        <p>Tu Saldo de Créditos</p>
        <h1>${rewardsData.credits_balance}</h1>
        <p className="disclaimer">1 Crédito = $1 ARS. Úsalos en tus próximas compras.</p>
      </div>

      <div className="referral-card">
        <h2>Invita a tus Amigos</h2>
        <p>Gana un 10% de comisión sobre el valor de sus compras, ¡para siempre!</p>
        <div className="code-box">
          <span>{rewardsData.referral_code}</span>
          <button onClick={handleCopyCode} title="Copiar código"><FaCopy /></button>
        </div>
        <button className="share-button" onClick={handleShare}>
          <FaShareAlt /> Compartir mi Código
        </button>
      </div>

      <div className="history-section">
        <h2>Historial de Créditos</h2>
        {rewardsData.transactions.length > 0 ? (
          rewardsData.transactions.map((tx, index) => (
            <div key={index} className="transaction-item">
              <div className={`icon-container ${tx.type}`}>
                {tx.type === 'cashback' ? <FaGift /> : <FaShareAlt />}
              </div>
              <div className="transaction-details">
                <p className="description">{tx.description}</p>
                <p className="date">{tx.date}</p>
              </div>
              <p className="amount">+${tx.amount}</p>
            </div>
          ))
        ) : (
          <p className="empty-history">Aún no tienes movimientos.</p>
        )}
      </div>
    </div>
  );
}

export default RewardsView;
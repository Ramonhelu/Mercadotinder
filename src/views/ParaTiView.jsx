import React, { useState, useEffect } from 'react';
import { FaPlay, FaSpinner, FaGift } from 'react-icons/fa';
import initialProducts from '../data/mockData';
import './ParaTiView.css';

const getRandomItems = (arr, n) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
};

// Ahora recibe 'onGameComplete' como prop
function ParaTiView({ onGameComplete }) {
  const [gameState, setGameState] = useState('welcome');
  const [duels, setDuels] = useState([]);
  const [currentDuelIndex, setCurrentDuelIndex] = useState(0);

  const startGame = () => {
    const duelProducts = getRandomItems(initialProducts, 10);
    const duelPairs = [];
    for (let i = 0; i < duelProducts.length; i += 2) {
      if (duelProducts[i+1]) { // Asegurarse de que hay un par
        duelPairs.push([duelProducts[i], duelProducts[i + 1]]);
      }
    }
    setDuels(duelPairs);
    setCurrentDuelIndex(0);
    setGameState('playing');
  };

  const handleDuelChoice = (chosenProduct) => {
    if (currentDuelIndex < duels.length - 1) {
      setCurrentDuelIndex(prev => prev + 1);
    } else {
      setGameState('loading');
    }
  };

  useEffect(() => {
    if (gameState === 'loading') {
      setTimeout(() => {
        const recommendations = getRandomItems(initialProducts, 8);
        // --- ¡CAMBIO CLAVE! ---
        // En lugar de mostrar resultados, notificamos al padre.
        onGameComplete(recommendations);
      }, 2000);
    }
  }, [gameState, onGameComplete]);


  if (gameState === 'welcome') {
    return (
      <div className="para-ti-container welcome">
        <FaGift className="welcome-icon" />
        <h1>Descubre tu Selección Diaria</h1>
        <p>Juega un rápido "Duelo de Estilos" para generar recomendaciones personalizadas basadas en tus gustos.</p>
        <button className="play-button" onClick={startGame}>
          <FaPlay /> ¡Jugar Ahora!
        </button>
      </div>
    );
  }

  if (gameState === 'playing' && duels.length > 0 && duels[currentDuelIndex]) {
    const [productA, productB] = duels[currentDuelIndex];
    return (
      <div className="para-ti-container playing">
        <h1>Duelo de Estilos ({currentDuelIndex + 1}/{duels.length})</h1>
        <p>¿Cuál prefieres?</p>
        <div className="duel-arena">
          <div className="duel-card" onClick={() => handleDuelChoice(productA)}>
            <img src={productA.images[0]} alt={productA.name} />
            <span>{productA.name}</span>
          </div>
          <div className="duel-card" onClick={() => handleDuelChoice(productB)}>
            <img src={productB.images[0]} alt={productB.name} />
            <span>{productB.name}</span>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'loading') {
    return (
      <div className="para-ti-container loading">
        <FaSpinner className="spinner-icon" />
        <h2>Analizando tus gustos...</h2>
        <p>Estamos creando una selección única para ti.</p>
      </div>
    );
  }

  // Ya no hay estado 'results' en este componente
  return null;
}

export default ParaTiView;
import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaStar } from 'react-icons/fa';
import './MatchAnimation.css';

// Definimos las variantes de la animación para un código más limpio
const animationVariants = {
  initial: {
    opacity: 0,
    scale: 0.5,
  },
  animate: {
    opacity: 1,
    scale: 1,
    rotate: [0, 10, -10, 0], // Un pequeño "wiggle" para darle vida
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15,
      duration: 0.5
    }
  },
  exit: {
    opacity: 0,
    scale: 1.5,
    transition: {
      duration: 0.3
    }
  }
};

function MatchAnimation({ type }) {
  return (
    <div className="match-animation-container">
      <motion.div
        variants={animationVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {type === 'like' && <FaHeart className="match-icon like" />}
        {type === 'superlike' && <FaStar className="match-icon superlike" />}
      </motion.div>
    </div>
  );
}

export default MatchAnimation;
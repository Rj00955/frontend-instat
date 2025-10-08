import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WaterDropsBackground = () => {
  const [drops, setDrops] = useState([]);

  const createDrop = useCallback((x, y) => {
    const id = Date.now() + Math.random();
    const newDrop = {
      id,
      x,
      y,
      size: Math.random() * 20 + 15, // Taille entre 15px et 35px
    };
    
    setDrops(prev => [...prev, newDrop]);

    // Supprimer la goutte après l'animation
    setTimeout(() => {
      setDrops(prev => prev.filter(drop => drop.id !== id));
    }, 3000);
  }, []);

  // Créer des gouttes automatiquement
  useEffect(() => {
    const autoDropInterval = setInterval(() => {
      const x = Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000);
      const y = Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000);
      createDrop(x, y);
    }, 800);

    return () => clearInterval(autoDropInterval);
  }, [createDrop]);

  // Créer des gouttes au clic
  const handleClick = (e) => {
    createDrop(e.clientX, e.clientY);
  };

  // Variants pour l'animation de la goutte
  const dropVariants = {
    initial: {
      scale: 0,
      opacity: 0.8,
    },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      scale: 0,
      opacity: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  // Variants pour l'onde circulaire
  const rippleVariants = {
    initial: {
      scale: 0,
      opacity: 0.7,
      borderWidth: "2px",
    },
    animate: {
      scale: 4,
      opacity: 0,
      borderWidth: "0px",
      transition: {
        duration: 1.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-gradient-to-br from-blue-50 to-cyan-100 overflow-hidden cursor-pointer"
      onClick={handleClick}
    >
      <AnimatePresence>
        {drops.map(drop => (
          <motion.div
            key={drop.id}
            className="absolute pointer-events-none"
            style={{
              left: drop.x - drop.size / 2,
              top: drop.y - drop.size / 2,
            }}
            variants={dropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Goutte d'eau */}
            <motion.div
              className="absolute rounded-full bg-blue-400 shadow-lg"
              style={{
                width: drop.size,
                height: drop.size,
              }}
              animate={{
                y: [0, 10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Ondes circulaires */}
            <motion.div
              className="absolute rounded-full border border-blue-300"
              style={{
                width: drop.size,
                height: drop.size,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              variants={rippleVariants}
              initial="initial"
              animate="animate"
            />
            
            <motion.div
              className="absolute rounded-full border border-blue-300"
              style={{
                width: drop.size,
                height: drop.size,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              variants={rippleVariants}
              initial="initial"
              animate="animate"
              transition={{
                delay: 0.3,
                duration: 1.5,
                ease: "easeOut"
              }}
            />
            
            <motion.div
              className="absolute rounded-full border border-blue-300"
              style={{
                width: drop.size,
                height: drop.size,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              variants={rippleVariants}
              initial="initial"
              animate="animate"
              transition={{
                delay: 0.6,
                duration: 1.5,
                ease: "easeOut"
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
      
      {/* Instructions */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-blue-600 text-sm bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full">
        Cliquez n'importe où pour créer une goutte d'eau
      </div>
    </div>
  );
};

export default WaterDropsBackground;
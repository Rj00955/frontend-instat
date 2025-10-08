import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WaterDrops3DBackground = () => {
  const [drops, setDrops] = useState([]);

  const createDrop = useCallback(() => {
    const id = Date.now() + Math.random();
    const x = Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000);
    const size = Math.random() * 8 + 4; // Taille entre 4px et 12px
    const speed = Math.random() * 0.5 + 0.8; // Vitesse de chute
    const waveStrength = Math.random() * 0.4 + 0.6; // Force de l'onde

    const newDrop = {
      id,
      x,
      y: -50, // Commence au-dessus de l'écran
      size,
      speed,
      waveStrength,
    };
    
    setDrops(prev => [...prev, newDrop]);

    // Supprimer la goutte après l'animation
    setTimeout(() => {
      setDrops(prev => prev.filter(drop => drop.id !== id));
    }, 4000);
  }, []);

  // Créer des gouttes automatiquement
  useEffect(() => {
    const autoDropInterval = setInterval(() => {
      createDrop();
    }, 300);

    return () => clearInterval(autoDropInterval);
  }, [createDrop]);

  // Animation de chute continue
  useEffect(() => {
    const animationFrame = requestAnimationFrame(() => {
      setDrops(prev => prev.map(drop => ({
        ...drop,
        y: drop.y + drop.speed * 2
      })));
    });

    return () => cancelAnimationFrame(animationFrame);
  }, [drops]);

  // Variants pour la goutte qui tombe
  const dropVariants = {
    initial: {
      y: -50,
      opacity: 0,
    },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  // Variants pour l'onde 3D réaliste
  const wave3DVariants = {
    initial: {
      scale: 0,
      opacity: 0.8,
      borderWidth: "1px",
    },
    animate: {
      scale: [0, 25],
      opacity: [0.8, 0],
      borderWidth: ["1px", "8px"],
      transition: {
        duration: 2,
        ease: "easeOut"
      }
    }
  };

  const splashVariants = {
    initial: {
      scale: 0,
      opacity: 1,
    },
    animate: {
      scale: [0, 1.5, 0],
      opacity: [1, 0],
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-blue-900 via-blue-800 to-indigo-900 overflow-hidden">
      {/* Effet de profondeur aquatique */}
      <div className="absolute inset-0 bg-blue-600/10 backdrop-blur-[1px]">
        {/* Bulles d'air en arrière-plan */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-blue-400/20"
              style={{
                width: Math.random() * 6 + 2,
                height: Math.random() * 6 + 2,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {drops.map((drop) => (
          <React.Fragment key={drop.id}>
            {/* Goutte qui tombe */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                left: drop.x - drop.size / 2,
                top: drop.y,
              }}
              variants={dropVariants}
              initial="initial"
              animate="animate"
            >
              <motion.div
                className="rounded-full bg-gradient-to-b from-cyan-300 to-blue-500 shadow-lg shadow-blue-400/50"
                style={{
                  width: drop.size,
                  height: drop.size,
                }}
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>

            {/* Onde 3D quand la goutte touche le "sol" (bas de l'écran) */}
            {drop.y > (typeof window !== 'undefined' ? window.innerHeight - 100 : 500) && (
              <motion.div
                className="absolute pointer-events-none"
                style={{
                  left: drop.x,
                  bottom: 0,
                }}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {/* Éclaboussure principale */}
                <motion.div
                  className="absolute rounded-full bg-cyan-300/40"
                  style={{
                    width: drop.size * 3,
                    height: drop.size,
                    left: -drop.size * 1.5,
                    bottom: 0,
                  }}
                  variants={splashVariants}
                />

                {/* Première onde 3D */}
                <motion.div
                  className="absolute rounded-full border border-cyan-300/60 bg-cyan-200/20 backdrop-blur-sm"
                  style={{
                    width: 10,
                    height: 10,
                    left: -5,
                    bottom: 0,
                  }}
                  variants={wave3DVariants}
                />

                {/* Deuxième onde avec décalage */}
                <motion.div
                  className="absolute rounded-full border border-blue-300/50 bg-blue-200/15 backdrop-blur-sm"
                  style={{
                    width: 10,
                    height: 10,
                    left: -5,
                    bottom: 0,
                  }}
                  variants={wave3DVariants}
                  transition={{
                    delay: 0.3,
                    duration: 2.2,
                    ease: "easeOut"
                  }}
                />

                {/* Troisième onde */}
                <motion.div
                  className="absolute rounded-full border border-indigo-300/40 bg-indigo-200/10 backdrop-blur-sm"
                  style={{
                    width: 10,
                    height: 10,
                    left: -5,
                    bottom: 0,
                  }}
                  variants={wave3DVariants}
                  transition={{
                    delay: 0.6,
                    duration: 2.5,
                    ease: "easeOut"
                  }}
                />

                {/* Gouttes d'éclaboussure */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full bg-cyan-300/70"
                    style={{
                      width: drop.size / 2,
                      height: drop.size / 2,
                    }}
                    initial={{
                      opacity: 0,
                      scale: 0,
                    }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      x: Math.cos((i * Math.PI) / 3) * 30,
                      y: -Math.sin((i * Math.PI) / 3) * 40 - 20,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </AnimatePresence>

      {/* Effet de surface de l'eau en bas */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-600/40 to-transparent backdrop-blur-[2px]">
        <motion.div 
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent"
          animate={{
            opacity: [0.3, 0.7, 0.3],
            x: [-100, 100, -100],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyan-200 text-sm bg-blue-900/50 backdrop-blur-sm px-6 py-3 rounded-full border border-cyan-400/30">
        🌊 Gouttes tombantes avec ondes 3D réalistes
      </div>
    </div>
  );
};

export default WaterDrops3DBackground;
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HyperRealisticWaterDrop = () => {
  const [isPouring, setIsPouring] = useState(false);
  const [drops, setDrops] = useState([]);

  const startPouring = useCallback(() => {
    setIsPouring(true);
    
    // Créer des gouttes en continu
    const dropInterval = setInterval(() => {
      setDrops(prev => {
        const newDrop = {
          id: Date.now() + Math.random(),
          createdAt: Date.now()
        };
        return [...prev, newDrop];
      });
    }, 800);

    // Arrêter après 5 secondes
    setTimeout(() => {
      clearInterval(dropInterval);
      setIsPouring(false);
    }, 5000);
  }, []);

  const removeDrop = useCallback((id) => {
    setTimeout(() => {
      setDrops(prev => prev.filter(drop => drop.id !== id));
    }, 3000);
  }, []);

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Surface de l'eau */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-cyan-500/20 to-blue-600/30 backdrop-blur-md">
        {/* Reflets sur l'eau */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-full bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent"
          animate={{
            x: [-100, 100, -100],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Conteneur principal */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-end pb-32">
        {/* Goutte qui se forme */}
        <motion.div
          className="relative mb-8 cursor-pointer"
          onClick={startPouring}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Source d'eau */}
          <motion.div
            className="w-6 h-4 bg-cyan-400/80 rounded-t-full backdrop-blur-sm"
            animate={
              isPouring 
                ? {
                    scaleY: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8],
                  }
                : {}
            }
            transition={{
              duration: 0.5,
              repeat: isPouring ? Infinity : 0,
            }}
          />
          
          {/* Goutte suspendue */}
          <motion.div
            className="absolute -bottom-2 left-1/2 transform -translate-x-1/2"
            animate={
              isPouring
                ? {
                    scale: [1, 1.1, 1],
                    y: [0, -2, 0],
                  }
                : {}
            }
            transition={{
              duration: 0.8,
              repeat: isPouring ? Infinity : 0,
            }}
          >
            <motion.div
              className="w-4 h-6 bg-gradient-to-b from-cyan-300 to-blue-500 rounded-full shadow-lg shadow-cyan-400/50"
              style={{
                filter: 'blur(0.5px)',
              }}
            />
          </motion.div>
        </motion.div>

        {/* Gouttes en chute */}
        <AnimatePresence>
          {drops.map((drop) => {
            removeDrop(drop.id);
            return (
              <WaterDrop key={drop.id} />
            );
          })}
        </AnimatePresence>

        {/* Instructions */}
        <motion.div
          className="text-cyan-100 text-center bg-blue-900/50 backdrop-blur-sm px-6 py-3 rounded-full border border-cyan-400/30 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm font-light">
            {isPouring ? '💧 Versement en cours...' : '👆 Cliquez pour verser des gouttes'}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// Composant pour une goutte individuelle
const WaterDrop = () => {
  const dropVariants = {
    initial: {
      y: -100,
      opacity: 0,
      scale: 0.8,
    },
    animate: {
      y: [0, 400], // Chute
      opacity: [0, 1, 1, 0],
      scale: [0.8, 1, 1.1, 1],
      transition: {
        y: {
          duration: 1.2,
          ease: [0.34, 1.56, 0.64, 1], // Courbe de chute réaliste
        },
        opacity: {
          duration: 1.2,
          times: [0, 0.1, 0.8, 1],
        },
        scale: {
          duration: 1.2,
          times: [0, 0.1, 0.9, 1],
        },
      },
    },
  };

  return (
    <>
      {/* Goutte en chute */}
      <motion.div
        className="absolute top-20 pointer-events-none"
        variants={dropVariants}
        initial="initial"
        animate="animate"
        exit={{ opacity: 0 }}
      >
        {/* Corps principal de la goutte */}
        <motion.div
          className="relative"
          animate={{
            y: [0, 2, 0], // Léger tremblement pendant la chute
          }}
          transition={{
            duration: 0.3,
            repeat: Infinity,
          }}
        >
          {/* Forme de goutte réaliste */}
          <div className="w-4 h-6">
            {/* Lumière principale */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-200 to-blue-600 rounded-full shadow-lg shadow-cyan-400/30" />
            
            {/* Reflet */}
            <div className="absolute top-1 left-1 w-1 h-2 bg-white/60 rounded-full blur-[0.5px]" />
            
            {/* Ombre portée */}
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-1 bg-blue-700/30 blur-sm rounded-full" />
          </div>

          {/* Traînée de chute */}
          <motion.div
            className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-3 bg-cyan-300/40 rounded-full blur-sm"
            animate={{
              height: [0, 4, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              delay: 0.1,
            }}
          />
        </motion.div>
      </motion.div>

      {/* Impact et ondulations */}
      <WaterImpact />
    </>
  );
};

// Composant pour l'impact sur l'eau
const WaterImpact = () => {
  const impactVariants = {
    initial: {
      scale: 0,
      opacity: 0,
    },
    animate: {
      scale: [0, 1, 2, 3],
      opacity: [0, 0.8, 0.4, 0],
      transition: {
        duration: 2,
        times: [0, 0.2, 0.6, 1],
        ease: "easeOut",
      },
    },
  };

  const splashVariants = {
    initial: {
      scale: 0,
      opacity: 0,
    },
    animate: {
      scale: [0, 1.5, 0],
      opacity: [0, 0.7, 0],
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 pointer-events-none"
      initial="initial"
      animate="animate"
    >
      {/* Couronne d'éclaboussure */}
      <motion.div
        className="absolute w-8 h-4 bg-cyan-300/50 rounded-full blur-sm"
        variants={splashVariants}
        style={{
          bottom: 0,
          left: -16,
        }}
      />

      {/* Première onde */}
      <motion.div
        className="absolute w-4 h-4 border border-cyan-300/60 rounded-full bg-cyan-200/20 backdrop-blur-sm"
        variants={impactVariants}
        style={{
          bottom: 0,
          left: -2,
        }}
      />

      {/* Deuxième onde */}
      <motion.div
        className="absolute w-4 h-4 border border-blue-300/40 rounded-full bg-blue-200/15 backdrop-blur-sm"
        variants={impactVariants}
        transition={{
          delay: 0.3,
          duration: 2.2,
        }}
        style={{
          bottom: 0,
          left: -2,
        }}
      />

      {/* Troisième onde */}
      <motion.div
        className="absolute w-4 h-4 border border-indigo-300/30 rounded-full bg-indigo-200/10 backdrop-blur-sm"
        variants={impactVariants}
        transition={{
          delay: 0.6,
          duration: 2.5,
        }}
        style={{
          bottom: 0,
          left: -2,
        }}
      />

      {/* Gouttelettes d'éclaboussure */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-300/70 rounded-full blur-[0.5px]"
          initial={{
            scale: 0,
            opacity: 0,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
            x: Math.cos((i * Math.PI) / 4) * (20 + Math.random() * 10),
            y: -Math.sin((i * Math.PI) / 4) * (15 + Math.random() * 8),
          }}
          transition={{
            duration: 0.8 + Math.random() * 0.4,
            ease: "easeOut",
            delay: 0.1,
          }}
          style={{
            bottom: 2,
            left: 0,
          }}
        />
      ))}
    </motion.div>
  );
};

export default HyperRealisticWaterDrop;